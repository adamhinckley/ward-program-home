# Manual SEO & AI Discovery Steps

These steps require your accounts (Google, Bing, Vercel, GitHub, and community forums) and should be completed after deploying this branch to production (`https://www.wardprogram.com`).

## The print video

It plays from `https://media.wardprogram.com/print-tutorial-v1.mp4`, in the public Cloudflare R2 bucket `ward-program-media`. Everything in that bucket is public, so keep only marketing files there. A new cut needs a new file name.

---

## 1. Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console).
2. Add and verify the **Domain** property `wardprogram.com` (via DNS TXT record) if you haven't already, or verify the URL-prefix property `https://www.wardprogram.com`.
3. In **Sitemaps**, submit:
   - `https://www.wardprogram.com/sitemap.xml`
4. Open **URL Inspection** and click **Request Indexing** (or **Test Live URL** → **Request Indexing**) for the highest-priority pages:
   - `https://www.wardprogram.com/`
   - `https://www.wardprogram.com/digital-ward-bulletin`
   - `https://www.wardprogram.com/ward-bulletin-alternatives`
   - `https://www.wardprogram.com/ward-bulletin-qr-code`
   - `https://www.wardprogram.com/ward-program-templates`
   - `https://www.wardprogram.com/printable-sacrament-meeting-program`
   - (Optional) `https://www.wardprogram.com/whats-new`, `https://www.wardprogram.com/pricing` and `https://www.wardprogram.com/how-to-make-a-sacrament-meeting-program`
5. In **Pages** (filtered to the sitemap), check back in 1–2 weeks to confirm:
   - `https://www.wardprogram.com/` is indexed as the canonical homepage.
   - `https://wardprogram.com/` appears under **Page with redirect** (not indexed directly).
   - No sitemap URLs remain under **Discovered – currently not indexed**.
6. In YouTube Studio, add `https://www.wardprogram.com/printable-sacrament-meeting-program` to the description of "How to Print a Ward Bulletin That Fits on One Sheet of Paper" (`VJEf8tjmixw`), once the page is live.

---

## 2. Bing Webmaster Tools (feeds Bing, Copilot, and DuckDuckGo)

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Add `https://www.wardprogram.com`. The fastest way is clicking **Import from Google Search Console** so verification carries over automatically.
3. In **Sitemaps**, verify or submit:
   - `https://www.wardprogram.com/sitemap.xml`
4. In **URL Inspection** (or **URL Submission**), inspect and request indexing for:
   - `https://www.wardprogram.com/`
   - `https://www.wardprogram.com/digital-ward-bulletin`
   - `https://www.wardprogram.com/ward-bulletin-alternatives`
   - `https://www.wardprogram.com/ward-bulletin-qr-code`
   - `https://www.wardprogram.com/ward-program-templates`
5. Check **SEO Reports / Recommendations** after recrawl to confirm any stale warnings (such as missing `<h1>` from before static prerendering) have cleared.

---

## 3. IndexNow & `INDEXNOW_KEY` (Optional)

IndexNow is already active and working out of the box using the committed key file `public/8a4341e8ba89027f43c0f6ab4ac85f2c.txt` (an IndexNow key is public by design, since IndexNow verifies ownership by fetching `https://www.wardprogram.com/<key>.txt`). Keeping the committed file is completely fine; no action is required unless you prefer to manage the key through environment variables instead.

If you want to switch to managing the key via `INDEXNOW_KEY`:

1. **Vercel (Production):**
   - Go to **Project Settings → Environment Variables** for `ward-program-home`.
   - Add `INDEXNOW_KEY` for the **Production** environment (reuse `8a4341e8ba89027f43c0f6ab4ac85f2c` to keep the already-verified key, or generate a new 32-character hex key with `openssl rand -hex 16`).
   - During `npm run build`, `scripts/prerender.mjs` writes `dist/<INDEXNOW_KEY>.txt` so `https://www.wardprogram.com/<INDEXNOW_KEY>.txt` is served automatically.
2. **GitHub Actions:**
   - Go to **Repository Settings → Secrets and variables → Actions** in `adamhinckley/ward-program-home`.
   - Add an Actions secret named `INDEXNOW_KEY` with the **exact same value**.
   - `.github/workflows/indexnow.yml` automatically submits updated URLs to `https://api.indexnow.org/indexnow` after every successful Vercel production deploy.
3. **Warning before removing the committed file:**
   - Only remove `public/8a4341e8ba89027f43c0f6ab4ac85f2c.txt` after **both** Vercel Production and GitHub Actions Secrets hold the exact same `INDEXNOW_KEY` and a production deploy has succeeded. If the Vercel variable is later removed or drifts out of sync with GitHub, the live key file disappears and the post-deploy IndexNow workflow will fail.

**Running IndexNow by hand after a deploy:**
```bash
# Preview URLs without sending (reads public/<key>.txt by default, or pass INDEXNOW_KEY=<key>)
npm run indexnow -- --all --dry-run

# Submit every sitemap URL to IndexNow
npm run indexnow -- --all

# Or submit only pages updated on or after a specific date
npm run indexnow -- --since 2026-12-10
```
You can also trigger `.github/workflows/indexnow.yml` manually from the GitHub **Actions** tab (**IndexNow → Run workflow**).

---

## 4. Check Vercel Domain Redirect Status Code (Optional)

Right now Vercel's domain-level redirect in **Project Settings → Domains** handles `wardprogram.com` before `vercel.json` routing runs, returning `308 Permanent Redirect` from `https://wardprogram.com/` to `https://www.wardprogram.com/`. Separately, Vercel's automatic HTTPS redirect sends `308` from `http://` to `https://`. Search engines treat `308` the same as `301`.

`vercel.json` also includes a `301` host redirect rule for `wardprogram.com` as a version-controlled fallback; it only runs if `wardprogram.com` is attached directly to the project instead of using Vercel's domain redirect.

If you want `https://wardprogram.com/` to return a literal `301` instead of `308`:
1. Open **Vercel Dashboard → Project → Settings → Domains**.
2. Click **Edit** next to `wardprogram.com`.
3. Under **Redirect to `www.wardprogram.com`**, change the status code from **308 (Permanent Redirect)** to **301 (Moved Permanently)** and save.

---

## 5. Build Real-World Mentions and Backlinks

New sites with few external links take longer to rank in Google and show up in AI assistant answers. Focus on genuine, helpful participation in places where ward clerks and bishoprics actually ask about digital programs:

- **Church Tech Forum (`tech.churchofjesuschrist.org`):**
  - Check that the forum is accepting new posts and review its rules first. Look for threads about electronic sacrament meeting programs, QR-code ward bulletins, and alternatives to printed programs.
  - Disclose that you built Ward Program, contribute genuinely to the discussion, and avoid unsolicited promotion.
- **Reddit (`r/latterdaysaints`):**
  - Participate in threads where ward clerks, executive secretaries, or bishopric members ask how other wards handle digital bulletins, QR codes, or privacy concerns with public directories.
  - Check the subreddit's self-promotion rules (and message moderators if unsure) before linking to your own product.
- **Ward Clerk, Executive Secretary, and Bulletin Facebook Groups:**
  - Share practical tips (e.g., QR code placement in foyers, privacy considerations for ward programs, or transitioning from paper) and mention Ward Program transparently when people ask for tools or WardBullet alternatives.
- **App stores:** App Store listings were the most common source in our December 2026 AI answer test. When the phone app is ready, use "ward bulletin" and "sacrament meeting program" in its listing.
- **Log progress:** Record a snapshot in `docs/seo-log.md` each month, using its **Target searches** table and AI answer test.

---

## 6. GitHub Repository

The repo `adamhinckley/ward-program-home` is public, so its page on GitHub is indexed too. Its description, website and topics are set (2026-12-17):

- **Description:** "Source code for wardprogram.com, the site for Ward Program: private digital sacrament meeting programs and ward bulletins for LDS wards."
- **Website:** `https://www.wardprogram.com`
- **Topics:** about the product (`lds`, `sacrament-meeting`, `ward-bulletin`, …) and the stack (`svelte`, `vite`, …).

GitHub's API can't set the social preview image, so upload it by hand:

1. Open **github.com/adamhinckley/ward-program-home → Settings → General → Social preview**.
2. Click **Edit → Upload an image** and choose `public/og-image.png` (1200 × 630, the same image the site uses).

Without it, links to the repo on Slack, X, LinkedIn and others show GitHub's generated card instead of the Ward Program image.
