# Nurana Dreamscape V6 — Vercel-compatible static portfolio

## Deploy without disconnecting Vercel
Copy **all contents** of this folder into the root of the existing GitHub repository (not into a nested folder). Keep the existing GitHub/Vercel integration. Run `git add .`, `git commit -m "Portfolio V6 projects, pricing and SEO"`, `git push origin main`. Vercel should redeploy from the connected branch. No framework/build command is required for a static site.

## IMPORTANT: SEO domain
The sitemap, robots.txt and Open Graph image URL currently use `https://nuranajafarova.online` as a **provisional** canonical domain. Verify that it is the actual Vercel-connected domain; if not, replace it in index.html, sitemap.xml and robots.txt before publishing.

## Reviews
Public reviews still require a configured Supabase backend. Add URL and publishable key to review-config.js and execute supabase-setup.sql. Without this, reviews remain **local preview only**. The V5 implementation shows a new review immediately to its author after successful database insertion and polls other open pages every 8 seconds. For a production launch, protect anonymous submissions with server-side CAPTCHA/rate limits, and add moderation/reporting. Never put service-role keys in frontend files.

## Pricing
The 3 pricing tiers are proposed guide prices only. Confirm them and adjust the included scope before publishing. No invented clients, reviews or outcomes are included.

## Project art
12 separate illustrations cropped from a custom-generated 4×3 art sheet. They are illustrative rather than real product screenshots. Individual project pages are under /projects/.

## Testing
Open index.html with VS Code Live Server and test at mobile/tablet/desktop widths. Run Lighthouse after deploying to measure real SEO, accessibility and performance. An automatic visual browser audit was not performed.


## V7 Soft Cloud update
- Softer project archive, full-bleed decorative background, refined filters and cards.
- Pricing cards redesigned with irregular cloud-shaped glass prices (guide prices unchanged).
- Review bubbles use irregular cloud silhouettes; Supabase configuration requirements remain unchanged.
- Generated artwork: assets/cloud-dreamscape.webp.
