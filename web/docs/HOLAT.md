# Holat (har ishdan keyin yangilanadi)

## Shablon kategoriya sahifalari (2026-12-16, branch `claude/template-category-pages`, #106 ustida)
- 8 ta yangi SEO sahifa `/resume-templates/[category]`: ats, simple, professional, modern, word, one-page, student,
  executive. Kontent: `lib/seo/template-categories.ts` (GuidePage, FAQ + Breadcrumb JSON-LD, mos shablonlar previewi,
  "Use X" CTA → `/register?next=/resume/new?template=X`). Student sahifasi uchun to'qima new-grad namunasi.
- Kannibalizatsiya: "harvard resume template" blog post'ga (harvard-resume-template-vs-google-docs), "resume format"
  `/resume-format`ga qoldirildi — ular uchun sahifa yo'q, faqat link.
- Ulandi: sitemap (`/resume-templates/*` sana), footer (ATS, Word, Student), llms.txt, hub sahifada "Browse by style",
  ATS vendor sahifalari va resume-format'dan ichki link. Kalit so'z hajmlari — uchinchi tomon taxmini (rankhero), GKP emas.

## Shablonlar v2: 9 shablon + rang tanlash (2026-12-16, branch `claude/templates-v2`, #105 ustida)
- Yangi: Professional (nom ostida qalin chiziq, sanalar o'ngda), Bold (rangli bosh band), Timeline (sanalar chap
  ustunda), Harvard (serif, ta'lim birinchi), Compact (bir sahifaga sig'diradi). Hammasi bitta o'qish ustuni, oddiy
  sarlavhalar — ATS o'qish tartibi pdftotext bilan tekshirildi.
- Rang: Modern/Professional/Bold/Timeline'da 7 ta accent (`ACCENT_COLORS`), `lcv_accent_<id>` localStorage'da,
  PDF/Word route'lariga `?template=&accent=` bilan uzatiladi. Word eksport ham shablonni oladi (font, rang, sarlavha,
  o'ngdagi sanalar tab bilan; Timeline Word'da o'ngdagi sanaga aylanadi — jadval ishlatilmaydi).
- Editor: pill tugmalar o'rniga gorizontal scroll bo'ladigan rasmli galereya (foydalanuvchining o'z matni bilan) +
  rang doirachalari. Bepul — faqat Classic (download-gate o'zgarmagan). Tekshiruv: `resume-templates.check.ts`.
  UI brauzerda ko'rilmagan (konteynerda Chromium yo'q); PDF'lar PNG'ga aylantirib ko'rildi.

## Qisman paywall: yuklashlar (2026-12-16, branch `claude/partial-download-paywall`)
- Egasi tanlovi: bepul akkaunt faqat Classic shablonni PDF qilib yuklaydi; Modern/Minimal/Executive PDF va Word (.docx)
  har qanday pullik rejada. Admin → Settings → Product → "Premium downloads" (default yoqilgan) bilan o'chiriladi.
- Server: `lib/download-gate.ts` (qoida), `lib/download-access.ts` (reja tekshiruvi; brauzer navigatsiyasi → 303
  `/pricing?download=1`, fetch → 402 `PREMIUM_DOWNLOAD`), `download_blocked` analytics eventi. Klient:
  `components/app/download-lock.tsx` (`/api/downloads/access`, Word link, UpgradeDialog `kind="download"`), shablon
  tugmalarida qulf belgisi. Cover letter .docx (packet orqali, u allaqachon pullik) va bepul letter sahifalari tegilmagan.
- Saytdagi "FREE PDF" va "PDF yoki Word bepul" matnlari Classic bo'yicha moslashtirildi (templates, builder, pricing FAQ,
  bosh sahifa, ai-info, llms.txt, resume example). `/resume-templates` title'i ("Free Resume Templates") saqlandi.
- Tekshiruv: `npx tsx src/lib/download-gate.check.ts`; lokal Postgres bilan: bepul → classic 200, modern/docx 402/303;
  grant qilingan reja → 200; kalit o'chiq → 200. UI skrinshot bilan tekshirilmagan (konteynerda brauzer yo'q).

## Audit: nega pul tushmayapti (2026-12-16, branch `claude/payments-audit-fixes`)
- Prod Hetzner'da (2.29.137.243, Coolify), lekin jonli kod ~25-noyabr holatida: `hetzner-migration`dagi
  29-noyabrdan keyingi commitlar (thank-you guide, blog navbati 15–17 dekabr) saytda 404. `npm run build:app`
  lokal o'tadi, demak to'xtash Coolify tomonda (auto-deploy/webhook yoki branch sozlamasi).
- Polar kodi (checkout → overlay → success sync → webhook → `Subscription`) to'g'ri yozilgan; kod xatosi topilmadi.
  Jonli checkout'ni test akkauntsiz sinab bo'lmadi.
- Asosiy biznes sabab: rezyume yaratish, barcha shablonlar, PDF va DOCX yuklash bepul va cheksiz; pul faqat
  JD match / role-fit / packet kabi qo'shimcha AI vositalari uchun. resume.io va boshqalar yuklashda to'lov oladi.
  Egasi qisman paywallni tanladi (yuqoridagi bo'lim, PR #105).
- `/api/site-status` endi `build.time` / `build.commit` qaytaradi (kunlik tekshiruv prod eng so'nggi commit'da
  ekanini ko'radi). Commit uchun Coolify'da "Include Source Commit in Build" yoqilishi kerak.
- Blog navbati (`blog-posts-queue.ts`) faqat `BLOG_SEED_ON_BUILD=1` bo'lsa bazaga tushadi — Coolify env'da tekshirish.

## Aktivatsiya: ro'yxatdan o'tgandan keyingi yo'l (2026-11-25, `hetzner-migration`, b66830c)
- Sabab: PostHog sessiya yozuvlari. 9 ta signupdan 4 tasi editorga yetmagan: dashboarddagi yon vositalarga
  chalg'ishgan, majburiy "qaysi rol?" qadamida chiqib ketishgan, namunadan boshlashda ikkinchi klik kerak bo'lgan.
- Qarorlar:
  - Ro'yxatdan o'tgach `next` bo'lmasa `/resume/new` ochiladi (email ham, yangi Google akkaunt ham).
  - `/resume/new` endi `/onboarding` ga majburan yubormaydi. `/onboarding` sahifasi saqlangan.
  - `?example=` bilan kelganda resume avtomatik yaratiladi: har bir tabda bir marta, sessionStorage kaliti
    `lcv_example_auto:*`.
  - Bosh sahifada bitta tugma bor — free ATS check (hero va final). "Build a resume" — matnli link,
    `cta=build_resume` tracking saqlangan.
- Kuzatish: 4-noyabrda (Vercel) PDF import 4 marta 422 qaytargan. Hetznerda free check PDF bilan ishlaydi;
  import jonli tekshirilsin.

## Hetzner'ga ko'chish (2026-11-20, branch `hetzner-migration`)
Vercel akkaunti suspended bo'ldi (sayt "Deployment Paused"), qaror: Vercel'dan to'liq chiqish, hammasi Hetzner/Coolify'da. Tayyor: `web/Dockerfile` (build bazasiz), `npm run release` (db push `--accept-data-loss`siz + seed + fixes, konteyner startida), `vercel.json` o'chirildi, runbook — `docs/HETZNER.md`. Qolgan: bazani Vercel Postgres'dan dump qilib Coolify Postgres'ga tiklash, env'larni Coolify'ga kiritish (egasi), DNS A → 2.29.137.243, cron'larni Scheduled Tasks'ga qo'yish, Polar webhook eventlarini qayta yuborish, X-Forwarded-For tekshiruvi.

Bu fayl — yangi chat/sessiya uchun **joriy holat**: "hozir nima qilindi, nima qolgan,
qaysi branch'da ishlanmoqda". Boshqa docs/ fayllari reja va spetsifikatsiyani biladi,
bu fayl holatni biladi. Yangi sessiya boshida shuni o'qing, eski chat tarixini qayta
o'qishga harakat qilmang.

**Qoida**: katta ish (PR, muhim o'zgarish, bloklangan narsa) tugagach — shu faylni
qisqa yangilang (3–10 qator yetarli).

## Branch

`main` — PR #102 gacha hammasi birlashtirilgan (2026-11-15). Ish branch'i:
`claude/compassionate-dijkstra-oa8wgc`, har merge'dan keyin `origin/main`ga tenglanadi.
Umumiy xarita, qoidalar va keyingi ishlar — [HANDOFF.md](./HANDOFF.md).

## Narx qayta ishlandi (2026-11-08, lokal commit)

- Sotiladigan rejalar: Week Pass $9 (7 kun), Pro $29/oy, 90-Day Pass $69 (90 kun);
  pass'lar bir martalik, avto-yangilanmaydi. Starter/Elite/Lifetime — legacy (eski
  mijozlar uchun ishlaydi, sotilmaydi). Bepul akkaunt: oyiga 2 JD match + 1 role-fit,
  faqat email tasdiqlangan bo'lsa. Admin → Limits → "Model for free users".
- **Deploydan oldin:** Polar'da Week Pass ($9) va 90-Day Pass ($69) one-time
  product yaratish, `POLAR_PRODUCT_WEEK` / `POLAR_PRODUCT_QUARTER` (yoki Admin →
  Integrations → Polar) ga yozish. Prod'da saqlangan `planLimits.free` (0/0/0) bo'lsa,
  Admin → Limits'da free qatorini 2/1/0 ga o'zgartirish kerak.

## "Soxta" tuyg'u olib tashlandi (2026-11-08, branch `ux-trust`, lokal commit)

- `public/images/people/*` (fon olib tashlangan 6 portret) va ishlatilmagan
  `photos/avatar-*`, `colleagues-celebrate` va h.k. o'chirildi. O'rniga haqiqiy UI:
  `components/site/resume-sheet.tsx` (namunaviy rezyume sahifasi), auth sahifalarida
  ATS hisobot kartasi, /about'da ikonli kartalar. Odam rasmi qaytarilmasin.
- Cookie banner — pastki ingichka bar; ko'rinib turganda `--lc-cookie-bar` bilan
  sahifaga pastdan padding beriladi (globals.css), StickyCta uning ustida turadi.
- /pricing: "7-day refund on Pro", pass'lar kafolatga kirmaydi (Terms bo'yicha); limitlar
  kalendar oyi bo'yicha (Week Pass'da "/month" yo'q). Bepul ATS check: 30 kunda 1 marta / tarmoq.

## O'z trafik analitikasi (2026-11-08, branch `traffic-analytics`, lokal commit)

- Cookie'siz, birinchi tomon analitika: `components/traffic-tracker.tsx` → `POST /api/t` →
  yangi `PageView` jadvali. IP saqlanmaydi: visitorId = SHA-256(kunlik salt + IP + UA + sayt),
  salt `AppSetting "trafficSalt"`da har UTC kuni almashadi. DNT/GPC, botlar, /admin-panel,
  /api va *.vercel.app preview yozilmaydi. 13 oydan eski qatorlar winback cron ichida o'chadi.
- Admin → Analytics qayta yozildi: Traffic / Pages / Sources / Audience / Journeys / Live,
  sana presetlari, New York/UTC, mamlakat/qurilma/manba filtrlari, oldingi davr bilan delta,
  funnel, har jadval CSV (`/api/admin-panel/analytics/export?table=…`).
- Tekshiruv: `npx tsx src/lib/traffic/traffic.check.ts`, e2e `e2e/traffic.spec.ts`.

## Sayt tasdiqlash, piksellar, haftalik hisobot (2026-11-08, branch `integrations-reports`, lokal commit)

- Admin → Integrations: **Site verification** (Search Console, Bing, Yandex, Meta domain,
  Pinterest — kod yoki butun `<meta>` teg qabul qilinadi, `<head>`da serverda chiqadi;
  saqlanganda `revalidatePath("/", "layout")`) va **Pixels & tags** (GTM, Meta Pixel, TikTok,
  Microsoft Clarity, LinkedIn Insight, Reddit). Parser/validator: `src/lib/site-tags.ts`,
  tekshiruv `npx tsx src/lib/site-tags.check.ts`.
- Piksellar faqat cookie bannerda **Accept** bosilgandan keyin yuklanadi (`launchcv_consent`
  = all; eski "Got it" rozilik hisoblanmaydi), hech qachon /admin-panel, /dashboard, /resume'da,
  preview/localhost'da emas. Privacy sahifasida ro'yxat va "Change your cookie choice".
- Haftalik hisobot: `/api/cron/weekly-report` (dushanba 13:07 UTC), egalar (owners) ga;
  Admin → Settings → Weekly report (on/off + "Send me this week's report now").
  `src/lib/weekly-report.ts`, tekshiruv `npx tsx src/lib/weekly-report.check.ts`.
- Admin → Settings → Product: **"Free AI needs a confirmed email"** (default on). Resend
  domeni tasdiqlanmaguncha (403 "domain is not verified") tasdiqlash xatlari ketmaydi —
  shu vaqtda o'chirib turish mumkin. Bepul vositalar textarea'lari Clarity'da yashiriladi
  (`data-clarity-mask`).
- **Email ishlaydi (2026-11-08):** launch-cv.com Resend'da Verified (us-east-1, Namecheap DNS:
  TXT `resend._domainkey`, CNAME `send`/`rsend`, TXT `_dmarc`). Sender
  `LaunchCV <info@launch-cv.com>`, test xat Gmail Inbox'ga keldi. Win-back manzili kiritilgan.

## SEO audit (2026-11-12)

- GSC: 110 indexed / 217 not (207 "Discovered – not indexed"), 3 oyda 80 click / 6.09K impression,
  o'rtacha pozitsiya 25.7, **tashqi havolalar: 0**. Asosiy to'siq — backlink yo'qligi, kod emas.
- Jonli sayt texnik jihatdan toza (351 URL: 404/noindex/canonical xatosi yo'q, depth ≤3, mobil LH 81–85).
- Tuzatildi: "ATS score" to'dasida 4 sahifa raqobat qilardi → `/blog/what-is-an-ats-score` →
  `/what-is-a-good-ats-score`, `/blog/how-to-check-ats-score-of-resume` → `/free-ats-check` (301,
  DB'da `archived` content-fixes orqali). Bosh sahifa title → "ATS-friendly resume builder".
- IndexNow: `public/<key>.txt` + `/api/cron/indexnow` (kunlik, oxirgi 3 kun o'zgargan URL'lar).
- Foydalanuvchi qiladi: `www` DNS + Vercel redirect; Bing Webmaster (GSC'dan import); backlinklar.

## Email dizayni + welcome offer (2026-11-08)

- `src/lib/email-layout.ts` — brendli shablon (v5: #121226 / #5440E8), kupon bloki (`offer`),
  checklist (`bullets`), eyebrow, footer linklari. Barcha xatlar shundan foydalanadi.
- **Welcome offer** (`src/lib/welcome-offer.ts`): email tasdiqlangach (Google — darhol) shaxsiy
  `HELLO…` kodi, default 20% / 48 soat. Admin → Discounts → Welcome offer. Amal qiluvchi welcome
  kodi bor odamga win-back yuborilmaydi; kod tugagach (ishlatilmasa) win-back mumkin.
  Checkout `BACK…` va `HELLO…` kodlarni bir xil qo'llaydi. Revenue'da "Welcome codes" guruhi.

## Win-back email (2026-11-08, branch `winback`, lokal commit)

- `src/lib/winback.ts` + `/api/cron/winback` (vercel.json cron, har kuni 15:07 UTC):
  checkout boshlagan yoki bepul AI limitiga yetgan, to'lamagan foydalanuvchiga 24 soatdan
  keyin BIR marta 30% / 48 soatlik shaxsiy Polar kodi bilan email. Admin → Discounts →
  "Win-back email". **Postal address bo'sh bo'lsa hech narsa yuborilmaydi** (CAN-SPAM) —
  deploydan keyin admin manzilni kiritishi kerak. `CRON_SECRET` env tavsiya etiladi.
- `User.marketingOptOutAt`, `/api/email/unsubscribe`. Tekshiruv: `npx tsx src/lib/winback.check.ts`.

## Biznes analitika (2026-11-08, branch `biz-analytics`, lokal commit)

- Admin → **Revenue** (`/admin-panel/revenue`) va **Product** (`/admin-panel/product`):
  daromad KPI (gross/discount/net, ARPPU, MRR/ARR, passlar), reja ulushi, chegirma
  kodlari (win-back guruhlangan), pass yangilash, Pro churn, mijozlar; aktivatsiya
  funnel, haftalik kogortalar, AI tool adoption, unit economics. Har jadval CSV
  (`/api/admin-panel/{revenue,product}/export`). Ruxsat: `users` (Subscriptions kabi).
- Matematika: `src/lib/biz-metrics.ts`, tekshiruv `npx tsx src/lib/biz-metrics.check.ts`.
- Refundlar (`order.refunded`) va Pro yangilanish to'lovlari (`renewal: true`) endi yoziladi
  (`src/lib/polar-apply.ts`).

## Joriy / bloklangan (2026-11-07)

- To'lov tuzatildi (Polar): Professional endi $29/oy (yangi product
  `2e23dae2-…`), access token yangilandi, webhook Standard Webhooks bilan
  qayta yaratildi, Admin → Integrations "Connection works". Eski yillik
  Professional product'ni Polar'da arxivlash — foydalanuvchi ixtiyoriy.
- SEO paketi (branch `claude/compassionate-dijkstra-oa8wgc`, PR ochildi):
  related-roles grafi (har rolga 6 ta, 0 inbound qolmadi), footer
  "Popular examples", blog READ NEXT, keyword sahifalari takrorini kamaytirish,
  `/investors` → `/about` 301, `/what-is-a-good-ats-score`, 4 yangi ATS vendor,
  4 yangi blog (cv-vs-resume, harvard template, thank-you email, STAR),
  asossiz statistikalar (HBR "3×", ResumeGo "2024") manbali raqamlarga
  almashtirildi — prod DB'da `content-fixes.json` orqali (endi FAQ'larni ham
  tuzatadi). Tadqiqot: `docs/seo-tadqiqot-2026-11.md`.
- Keyingi g'oyalar: bepul "job description keyword extractor" vositasi,
  resume summary examples hub, mock interview / skills postlari.
- Foydalanuvchi qiladi: GSC Request Indexing, backlink outreach (materiallar
  oldin berilgan). Link sotib olish / spam backlink — qilinmaydi.
- **Tekshirish kerak:** Vercel → Settings → Git → Production Branch `main`.

## Limitni tejash

- Og'ir subagent/workflow kerak bo'lmasa chaqirmang, javoblar qisqa bo'lsin.
- "Cloud memory" vositalari (claude-mem va shunga o'xshash) bu muhitda ishlamaydi —
  har yangi chat = yangi vaqtinchalik konteyner, faqat git'ga commit qilingan narsa
  saqlanadi. Shu HOLAT.md — aynan shu uchun.
