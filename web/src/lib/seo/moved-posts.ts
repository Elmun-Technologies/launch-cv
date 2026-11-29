import { THANKYOU_OLD_BLOG_SLUG } from "@/lib/seo/thank-you-email";

/**
 * Blog posts whose content now lives on a guide page. Their URLs 301 in
 * next.config.ts; these slugs are kept out of blog lists, feeds and the
 * sitemap so nothing links to a redirect. The DB rows are left untouched.
 */
export const MOVED_POST_SLUGS: ReadonlySet<string> = new Set([THANKYOU_OLD_BLOG_SLUG]);
