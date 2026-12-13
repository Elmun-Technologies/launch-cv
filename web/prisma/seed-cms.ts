/**
 * Seeds published blog posts from src/lib/blog-posts.ts into the BlogPost table.
 *
 * Two modes:
 *
 *   1. Manual (explicit publish/sync) — upserts by slug, so edits to
 *      blog-posts.ts are pushed to the DB:
 *        DATABASE_URL=postgresql://… npm run db:seed
 *
 *   2. Build-integrated, opt-in and create-only — chained into `npm run build`
 *      via the `--build-gate` flag. It is a no-op unless the environment sets
 *      BLOG_SEED_ON_BUILD=1, and it only INSERTS missing posts (never updates),
 *      so admin-panel edits are never overwritten on deploy.
 *
 * Queued posts (src/lib/blog-posts-queue.ts) are seeded the same way, but a
 * post dated in the future goes in as "scheduled" with scheduledFor = its
 * date; promoteScheduled() publishes it on the first request after that.
 * A queued post whose date has already passed goes in as published now.
 *
 * The build-gated path never throws: on any failure it logs a warning and
 * exits 0, so a seed hiccup can never fail a deploy.
 */

import { PrismaClient } from "@prisma/client";
import { BLOG_POSTS, type BlogPost } from "../src/lib/blog-posts";
import { QUEUED_POSTS } from "../src/lib/blog-posts-queue";

const buildGated = process.argv.includes("--build-gate");
const seedFlag = (process.env.BLOG_SEED_ON_BUILD ?? "").toLowerCase();
const buildSeedEnabled = ["1", "true", "yes", "on"].includes(seedFlag);
// Auto-deploys never clobber admin edits; manual runs sync git → DB.
const createOnly = buildGated;

function sectionsToMarkdown(sections: Array<{ heading: string; body: string }>): string {
  return sections.map((s) => `## ${s.heading}\n\n${s.body.trim()}`).join("\n\n");
}

async function main() {
  if (buildGated && !buildSeedEnabled) {
    console.log("[seed-cms] Skipped: build-gated and BLOG_SEED_ON_BUILD is not enabled.");
    return;
  }
  if (!process.env.DATABASE_URL) {
    console.warn("[seed-cms] Skipped: DATABASE_URL is not set.");
    return;
  }

  const prisma = new PrismaClient();
  const now = new Date();
  let inserted = 0;
  let updated = 0;
  let skipped = 0;

  try {
    const all: { post: BlogPost; queued: boolean }[] = [
      ...BLOG_POSTS.map((post) => ({ post, queued: false })),
      ...QUEUED_POSTS.map((post) => ({ post, queued: true })),
    ];
    for (const { post, queued } of all) {
      const dated = new Date(post.date);
      // Queued posts: future → scheduled for 09:00 Tashkent (04:00 UTC) on their date; past → published now.
      const scheduledFor = queued ? new Date(`${post.date}T04:00:00Z`) : null;
      const isScheduled = !!scheduledFor && scheduledFor > now;
      const publishedAt = isScheduled ? null : queued ? now : dated;
      const bodyMd = sectionsToMarkdown(post.sections);
      const existing = await prisma.blogPost.findUnique({
        where: { slug: post.slug },
        select: { id: true },
      });

      // Queued posts are always create-only: re-running must not re-date or re-schedule them.
      if (existing && (createOnly || queued)) {
        skipped++;
        continue;
      }

      const content = {
        title: post.title,
        description: post.description,
        category: post.category,
        tags: post.tags,
        readingTime: post.readingTime,
        authorName: post.author.name,
        authorRole: post.author.role,
        authorBio: post.author.bio,
        bodyMd,
        faqs: post.faqs ?? undefined,
        coverUrl: post.coverImage ?? undefined,
        coverAlt: post.coverAlt ?? undefined,
        seoTitle: post.seoTitle ?? undefined,
        seoDescription: post.seoDescription ?? undefined,
        status: isScheduled ? "scheduled" : "published",
        publishedAt,
        scheduledFor: isScheduled ? scheduledFor : null,
      };

      await prisma.blogPost.upsert({
        where: { slug: post.slug },
        create: { slug: post.slug, ...content, createdAt: publishedAt ?? now, updatedAt: now },
        update: content,
      });

      if (existing) updated++;
      else inserted++;
    }

    console.log(
      `[seed-cms] Done. Inserted ${inserted}, updated ${updated}, skipped ${skipped} (existing).`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  const message = err instanceof Error ? err.message : String(err);
  if (buildGated) {
    // Never fail a deploy over seeding.
    console.warn(`[seed-cms] Non-fatal error during build seed: ${message}`);
    process.exit(0);
  }
  console.error(err);
  process.exit(1);
});
