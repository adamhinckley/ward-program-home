# SEO log

How www.wardprogram.com is doing in search, one dated snapshot at a time. Add a new snapshot at the
top of **Snapshots** with the same tables, so `git log -p docs/seo-log.md` and side-by-side reading
show what moved. Log site changes that could affect search under **Changes**.

Where the numbers come from:

- **Google:** Search Console → Performance → Search results (Web), date range "3 months", with
  Clicks, Impressions and Average position switched on. Index status from Pages, filtered to the
  sitemap, and URL Inspection.
- **Bing:** Bing Webmaster Tools → Search Performance and Recommendations.

Search Console runs 2–3 days behind, and positions on a handful of impressions jump around. Treat a
change as real once a query has about 50 impressions.

## Changes

Newest first. Dates are when the change merged to `main` (live a few minutes later).

| Date       | Change                                                                                                                                                    | PR  |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --- |
| Not merged | New article `/why-no-ward-search` (why there is no public ward search, asking before listing a phone number), with an FAQ entry and links from the privacy page and footer | #24 |
| Not merged | Search pass for ward bulletin queries: new `/ward-bulletin-qr-code`, `/printable-sacrament-meeting-program` (the folded paper program, plus a free Word template) and `/whats-new`; copy rewritten on every page; `/ward-program-templates` rewritten to answer "sacrament meeting program template" with the editor's six templates; `/ward-bulletin-alternatives` rewritten to cover eleven tools with sources; home title, H1, description and FAQ now lead with "ward bulletin" and the one QR code; "LDS" added to titles that were read as hospital wards; "Keep reading" links between pages | #22 |
| 2026-12-17 | GitHub repo: README rewritten as a product overview with links to every guide; repo description, website (`www.wardprogram.com`) and topics set          | #20 |
| 2026-12-12 | New article `/edit-ward-program-on-phone` (the editor's phone layout)                                                                                      | #17 |
| 2026-12-10 | SEO & AI discovery pass: `WebApplication` schema updated (`BusinessApplication`, `Web, iOS, Android (browser)`), natural "LDS" and "web app" copy, new phone/comparison FAQs, updated `/ward-bulletin-alternatives` and `/digital-ward-bulletin` titles/H1s/descriptions, optional `INDEXNOW_KEY` env support, `vercel.json` fallback 301 rule, and `SEO-MANUAL-STEPS.md` | #16 |
| 2026-12-02 | Home title now "Ward Program — Private Sacrament Meeting Programs and Ward Bulletins"; home description says "ward bulletins"; new article `/digital-ward-bulletin` | #13 |
| 2026-12-01 | Redesigned program article updated for Program Header and Center Text                                                                                    | #9  |
| 2026-11-30 | Articles page and `/redesigned-ward-program` article                                                                                                       | #8  |
| 2026-11-30 | IndexNow: Bing is sent changed pages after each production deploy                                                                                        | #7  |
| 2026-11-26 | Every page prerendered to HTML, canonical tags on `https://www.wardprogram.com/…`, sitemap, JSON-LD, `llms.txt`, new pricing / privacy / alternatives / guide pages | #2  |

Before #2 the site was built in the browser, so crawlers saw an empty page with no `<h1>`, and the
home page's canonical tag pointed at `https://wardprogram.com/` (no `www`).

## Target searches

Check once a month. In Search Console, filter Performance by each query (contains) and note the page
that got the impressions. If it isn't the page below, two pages are competing for that search.

| Search                                                          | Page that should answer it           |
| --------------------------------------------------------------- | ------------------------------------ |
| ward bulletin app, ward bulletin maker, online ward bulletin    | `/`                                  |
| sacrament meeting program app                                   | `/`                                  |
| digital ward bulletin, digital sacrament meeting program        | `/digital-ward-bulletin`             |
| ward bulletin QR code                                           | `/ward-bulletin-qr-code`             |
| LDS sacrament meeting program template, ward program template   | `/ward-program-templates`            |
| blank or printable sacrament meeting program                    | `/printable-sacrament-meeting-program` |
| "Are there any good apps…", WardBullet alternative, Ward Agenda | `/ward-bulletin-alternatives`        |

Copy this table into each monthly snapshot:

| Search | Impressions | Avg position | Clicks | Page shown | Named in AI answer? |
| ------ | ----------: | -----------: | -----: | ---------- | ------------------- |

Also note the month's new trials and `start_free_trial` clicks (Vercel Analytics, `mkt_cta_click`).

**AI answer test.** Ask each search in a new chat with web search on and memory off (ChatGPT,
Claude, Perplexity, Gemini). Don't mention Ward Program. Record whether it is named, what is
recommended first, and which pages are cited. Use the same wording every month. Keep the results in
`docs/ai-answer-test.local` (ignored by Git), not here: this repo is public.

## Snapshots

### 2026-12-02

Search Console data covers 2026-11-25 to 2026-11-30 (the new site's first days). #13 had just
merged, so none of its effect is in these numbers: this is the baseline for "ward bulletin".

**Google queries**

| Query             | Clicks | Impressions | Position | Notes                                                        |
| ----------------- | -----: | ----------: | -------: | ------------------------------------------------------------ |
| ward program      |      1 |           8 |      3.4 | Our name and the general term                                |
| ward bulletin app |      0 |           4 |      6.0 | Competitor name; likely lands on `/ward-bulletin-alternatives` |
| wardbullet        |      0 |           1 |      7.0 | Competitor name                                              |
| ward bulletin     |      0 |           1 |     25.0 | Target of #13                                                |
| ward directory app |     0 |           1 |     28.0 | Different product; ignore                                    |
| ward tracker      |      0 |           1 |     71.0 | Different product; ignore                                    |

**Google index**

- URL Inspection: every sitemap page reports "URL is on Google".
- The Pages report (filtered to the sitemap) still showed the older state: 1 indexed
  (`/how-to-make-a-sacrament-meeting-program`), 5 "Discovered – currently not indexed", and 1
  "Alternate page with proper canonical tag" (the `www` home page, from the old canonical tag; Google
  had indexed `https://wardprogram.com/` instead, last crawled 2026-11-24).
- "Page with redirect": `http://wardprogram.com/` and `http://www.wardprogram.com/`. Expected: they
  redirect to `https://www.wardprogram.com/`. Nothing to fix.

**Bing**

- Recommendations: "The `<h1>` tag is missing" on the home page, High. Stale: from a crawl before
  #2. The live page has an `<h1>`.

**Pages in the sitemap:** 10 (`/`, `/pricing`, `/private-ward-program`,
`/ward-bulletin-alternatives`, `/articles`, `/how-to-make-a-sacrament-meeting-program`,
`/digital-ward-bulletin`, `/redesigned-ward-program`, `/privacy-policy`, `/terms`).

**Next check (mid-December)**

- "ward bulletin" position (was 25) and impressions after #13.
- The Pages report shows the home page under `https://www.wardprogram.com/`, and
  `https://wardprogram.com/` moves to "Page with redirect".
- `/digital-ward-bulletin` indexed.
- Bing's `<h1>` warning cleared after a recrawl.
