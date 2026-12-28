# Glassa Decor | Next.js Website Source

Original multi-page website inspired by the editorial layout of EXE Interior, without copying its brand, text, assets, reviews, or design implementation.

## Included
- Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP/Swiper dependencies for extension
- Homepage, About, Services and six detail pages, Projects and eight detail pages, Gallery, Testimonials, Contact
- Responsive navigation, hero video support, interactive filtering, full-screen gallery, process accordion, testimonial placeholders, social links, WhatsApp
- PostgreSQL/Prisma models for enquiries, projects, content, media
- Server-side enquiry validation and optional Resend email notifications
- Password-protected admin area (`/admin`) with enquiry statuses, project records, content records, Cloudinary upload

## Start locally
1. Install Node.js 20+ and PostgreSQL.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL`, `ADMIN_EMAIL`, a **unique long** `ADMIN_PASSWORD`, and `SESSION_SECRET` of at least 32 random characters.
4. Run `npx prisma generate` then `npx prisma db push`.
5. Run `npm run dev` and open http://localhost:3000.
6. Admin: http://localhost:3000/admin.

## Before public launch
- **Important:** This is a development source package, not a deployed or verified production service. Dependencies were not installed or tested in this environment. Run `npm run build`, accessibility/security tests, and a deployment smoke test.
- Admin project and content records are stored, but public project pages currently read demonstration data in `lib/data.ts`. Connect public pages to published Prisma records and CMS content before claiming live publishing from admin.
- Replace all AI-generated illustrative concepts with authorized real project images and videos. Do not present concepts as completed Glassa Decor work.
- Provide the actual black/gold logo and approved client testimonials. The `G` monogram and review carousel are placeholders.
- Configure `NEXT_PUBLIC_HERO_VIDEO_URL`, `NEXT_PUBLIC_SHOWCASE_VIDEO_URL` to your own licensed MP4 URLs. Without them, still-image fallback is shown.
- Configure `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_PINTEREST_URL`. No Instagram scraping or official embedded feed is active.
- Configure Cloudinary credentials for media uploads, Resend verified sender/domain for email alerts.
- Add rate limiting, CSRF strategy as appropriate, CAPTCHA/anti-spam, privacy policy, backup/retention plan, and multi-factor authentication for production admin use. Use HTTPS and managed secrets.
- Before-and-after slider and project video metadata are extension points; no real before/after media was provided.
- The map button searches the provided area rather than asserting a verified pin.

Visual in this file was generated with Microsoft Copilot.
