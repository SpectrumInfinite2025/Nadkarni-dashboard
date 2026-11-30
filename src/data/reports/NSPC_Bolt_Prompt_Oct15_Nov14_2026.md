# NSPC Reporting Dashboard — NEW TAB BUILD PROMPT
## Period: October 15 – November 14, 2026
## Tab Label: **"Oct 15 through Nov 14"** — set as the LATEST (rightmost) tab

> **Paste this entire file into Bolt as the build instruction for the NSPC reporting dashboard.**
> Live project: **https://nadkarni-reporting-dashboard.bolt.host/**

---

## ⚠️ CARDINAL RULE — READ FIRST

You are working on a **live, existing** project at **https://nadkarni-reporting-dashboard.bolt.host/**. Every existing tab — its data, styles, scripts, and layout — **must remain 100% untouched.** Your only task is to add **one new tab** labelled **"Oct 15 through Nov 14"**, inserted as the **newest (rightmost) tab** and shown as the latest period.

If you cannot guarantee the existing tabs stay untouched, **STOP and describe your plan before writing any code.**

---

## 🔒 DATA RULES (non-negotiable)

1. **Use only the numbers in the screenshots listed below.** Do not calculate, estimate, round, infer, or invent any figure or percentage. If a number is not on a screenshot, it does not go in the report.
2. **Trend badges (▲/▼/0%) come only from the screenshots.** Use the platform's own change % exactly, labelled as reported by the platform. Do not manufacture a percentage for any metric that doesn't display one.
3. **Period-over-period comparison** (vs. Sep 15 – Oct 14) shows the two real values side by side with a simple ▲/▼ direction arrow only — **no computed % deltas.**
4. **Source caption on every image:** italic grey *Source: [filename]* directly beneath each embedded screenshot.
5. Keep commentary **short and practical.** Consultant notes are one tight paragraph each, action-oriented, no filler.
6. **This was a soft month across both channels.** Report the declines plainly and honestly — do not spin them.

---

## 🖼️ IMAGE MANIFEST — embed all 13, exact placement

Every screenshot must be **physically embedded as `<img>`**, captioned *Source: [filename]*, lightbox-enabled (click to expand, Escape to close), and paired with its data as interactive UI (KPI cards / tables / charts).

### LinkedIn (8)

| # | Filename | Placement |
|---|---|---|
| 1 | `Highlights.png` | 1.1 Content Highlights (KPI block) |
| 2 | `Highlight Metrics.png` | 1.1 Content Highlights (impressions trend) |
| 3 | `Follower Highlights.png` | 1.2 Follower Growth |
| 4 | `Follower Metrics.png` | 1.2 Follower Growth (daily trend) |
| 5 | `Followers Location.png` | 1.2 Follower Growth (location breakdown) |
| 6 | `Visitor Highlights.png` | 1.3 Visitor Metrics |
| 7 | `Visitor Metrics.png` | 1.3 Visitor Metrics (desktop vs mobile) |
| 8 | `Competitors.png` | 1.4 Competitive Benchmarking |

### Google Analytics / Search Console (5)

| # | Filename | Placement |
|---|---|---|
| 9 | `Active Users.png` | 2.1 GA4 Active Users |
| 10 | `Active users By Country.png` | 2.2 Geographic Performance |
| 11 | `Session Traffic.png` | 2.3 Traffic by Channel |
| 12 | `Page and Session Durations.png` | 2.4 Top Pages (GA4) |
| 13 | `Search Queries Leading to the website.png` | 2.5 Top Search Queries (GSC) |

*Not provided this cycle (omit cleanly — do not carry forward or fabricate): GSC aggregate totals (clicks / impressions / CTR / position), branded/non-branded split, image-search clicks, Core Web Vitals.*

---

## 🧱 TAB STRUCTURE

```
HERO — banner (navy → teal gradient) + 8 KPI cards (4 LinkedIn + 4 Web), count-up
STICKY SUB-NAV — [ Overview ] [ LinkedIn ] [ Google Analytics ] [ Search Console ] [ vs. Last Period ] [ Actions ]
SECTION 1 — LINKEDIN ANALYTICS
SECTION 2 — GOOGLE ANALYTICS & SEARCH CONSOLE
SECTION 3 — vs. LAST PERIOD (Sep 15 – Oct 14, 2026)
SECTION 4 — PRIORITY ACTIONS
SECTION 5 — TECHNICAL SEO TRACKER
FOOTER — Data Source Index
```

---

## 🎯 HERO — 8 KPI CARDS

**Banner title:** `October 15 – November 14, 2026` · sub-label `Reporting cycle 8 · Latest`

### LinkedIn (4)
| Metric | Value | Badge (as shown) |
|---|---|---|
| Impressions | **1,983** | ▼ 54.3% |
| Reactions | **56** | ▼ 45.6% |
| Total Followers | **1,345** | — |
| Page Views | **92** | ▼ 34.3% |

### Web (4)
| Metric | Value | Badge (as shown) |
|---|---|---|
| Active Users | **509** | ▼ 43.4% |
| New Users | **480** | ▼ 46.9% |
| Sessions | **688** | — |
| Engaged Sessions | **339** | ▼ 31.1% |

**Overview line (one sentence under hero):** A quieter cycle on every front — LinkedIn reach and website traffic both eased off last month's levels — but the structural story holds: the ester/ether search demand is still enormous and still barely converting, the US is still the #2 market, and Direct still outweighs Organic Search.

---

## 📘 SECTION 1 — LINKEDIN ANALYTICS
*Data for 10/15/2026 – 11/14/2026*

### 1.1 Content Highlights
**Embed:** `Highlights.png`, `Highlight Metrics.png`

| Metric | Value | Badge |
|---|---|---|
| Impressions | 1,983 (100% organic, 0 sponsored) | ▼ 54.3% |
| Reactions | 56 | ▼ 45.6% |
| Comments | 1 | ▼ 66.7% |
| Reposts | 0 | 0% |

Impressions trend (`Highlight Metrics.png`): organic only, choppy with no sustained breakout — early peaks near ~170, tapering through the back half.

**Consultant Note:** *Reach halved this month on 7 posts. There was no breakout post to carry the numbers, and the content that went out didn't travel. The fix isn't more posts — it's a sharper hook on the ones we do publish.*
— Yogi, Digital Marketing Consultant

### 1.2 Follower Growth
**Embed:** `Follower Highlights.png`, `Follower Metrics.png`, `Followers Location.png`

| Metric | Value | Badge |
|---|---|---|
| Total Followers | 1,345 | — (flat vs last period) |
| New Followers (last 31 days) | 14 | ▼ 54.8% |

Follower trend (`Follower Metrics.png`): 14 organic / 0 sponsored.

**Follower demographics by location (top 10):**

| Location | Followers | Share |
|---|---|---|
| Mumbai Metropolitan Region, India | 431 | 32% |
| Greater Delhi Area, India | 63 | 4.7% |
| Pune/Pimpri-Chinchwad Area, India | 62 | 4.6% |
| Greater Ahmedabad Area, India | 42 | 3.1% |
| Greater Bengaluru Area, India | 35 | 2.6% |
| Greater Vadodara Area, India | 31 | 2.3% |
| Greater Chennai Area, India | 29 | 2.2% |
| Greater Hyderabad Area, India | 25 | 1.9% |
| Greater Istanbul, Türkiye | 24 | 1.8% |
| Greater Kolkata Area, India | 14 | 1% |

**Consultant Note:** *Total followers held flat at 1,345 — 14 joined, roughly the same number drifted off. The core geography is still exactly right (Mumbai, Pune, Ahmedabad, Vadodara, plus Istanbul via Nordmann), so this is an engagement problem, not an audience-fit problem.*
— Yogi, Digital Marketing Consultant

### 1.3 Visitor Metrics
**Embed:** `Visitor Highlights.png`, `Visitor Metrics.png`

| Metric | Value | Badge |
|---|---|---|
| Page Views | 92 | ▼ 34.3% |
| Unique Visitors | 32 | ▼ 45.8% |
| Custom Button Clicks | **0** | — (7th consecutive cycle at zero) |

Device split (`Visitor Metrics.png`): Desktop 20 · Mobile 72.

> 🚨 **Critical:** The LinkedIn page CTA button has now logged **zero clicks for seven straight cycles.** Label and destination both need to change — this is a one-hour config fix we keep deferring.

### 1.4 Competitive Benchmarking
**Embed:** `Competitors.png`
*Compare growth — LinkedIn's rolling "last 30 days" window (not the custom report range):*

| Company | Followers | New Followers | Posts | Comments | Reactions |
|---|---|---|---|---|---|
| Atul Ltd | 151,644 | 1.5K (▲2.8%) | 18 (▲28.6%) | 17 (▼66%) | 3.7K (▲3.9%) |
| Prakash Chemicals International | 33,160 | 330 (▲36.9%) | 10 (▲42.9%) | 9 (▲200%) | 793 (▲108.1%) |
| Cardolite Corporation | 6,465 | 65 (▼39.3%) | 2 (▼66.7%) | 1 (▼85.7%) | 135 (▼56.7%) |
| Admark Polycoats | 1,774 | 50 (▼5.7%) | 4 (▲300%) | 5 (▲150%) | 194 (▲1,193.3%) |
| Macro Polymers Pvt. Ltd. – India | 5,087 | 48 (▼31.4%) | 0 (▼100%) | 0 (▼100%) | 1 (▼90%) |
| **Nadkarni SPC (You)** | **1,345** | **6 (▼80.6%)** | **7 (▼30%)** | **2 (▼33.3%)** | **70 (▼29.3%)** |

**Consultant Note:** *Note the new name in our set — Admark Polycoats — which out-engaged us this window despite one-size-smaller reach. Our whole peer group is active while we're the quietest we've been in months. We need to get back to publishing content that earns comments, not just impressions.*
— Yogi, Digital Marketing Consultant

---

## 📗 SECTION 2 — GOOGLE ANALYTICS & SEARCH CONSOLE
*GA4 + Google Search Console · Oct 15 – Nov 14, 2026*

### 2.1 GA4 Active Users
**Embed:** `Active Users.png`

| Metric | Value | Badge |
|---|---|---|
| Active Users | 509 | ▼ 43.4% |
| Views | 1.4K | ▼ 29.9% |
| New Users | 480 | ▼ 46.9% |
| Engaged Sessions | 339 | ▼ 31.1% |

Render the daily active-users line against the Plastics & Polymers peer median band shown in the screenshot.

**Consultant Note:** *The website softened in step with LinkedIn this month — active and new users both down over 40% off the prior cycle. Engaged sessions fell less than total users, so the people who did arrive still engaged; there were simply fewer of them. Worth watching whether this is a one-month dip or the start of a trend.*
— Yogi, Digital Marketing Consultant

### 2.2 Geographic Performance
**Embed:** `Active users By Country.png`
*Active users by country (Total active users 509):*

| Country | Active Users | Share | New Users | Engagement Rate |
|---|---|---|---|---|
| India | 234 | 45.97% | 211 | 62.95% |
| United States | 99 | 19.45% | 98 | 27.93% |
| Singapore | 36 | 7.07% | 33 | 31.58% |
| New Zealand | 33 | 6.48% | 33 | 15.15% |
| China | 23 | 4.52% | 22 | 42.31% |
| United Kingdom | 5 | 0.98% | 5 | 50% |
| Canada | 4 | 0.79% | 4 | 80% |
| Iran | 4 | 0.79% | 4 | 0% |
| Japan | 4 | 0.79% | 4 | 80% |

> 💡 **Insight:** The US is firmly the #2 market (99 users) but its engagement rate is the weakest of the top five at 27.93% — traffic arrives, intent doesn't match. India by contrast engages at 62.95%.

**Consultant Note:** *The US gap is the one to act on — nearly 100 users a month and under 28% engaged. That's a content-intent mismatch we can fix with US-facing meta and clearer next steps on landing.*
— Yogi, Digital Marketing Consultant

### 2.3 Traffic by Channel
**Embed:** `Session Traffic.png`
*Sessions by Session primary channel group (Total 688 sessions · 339 engaged · 49.27% engagement rate):*

| Channel | Sessions | Share | Engaged Sessions | Engagement Rate |
|---|---|---|---|---|
| Direct | 335 | 48.69% | 111 | 33.13% |
| Organic Search | 315 | 45.78% | 209 | 66.35% |
| Organic Social | 14 | 2.03% | 6 | 42.86% |
| Referral | 12 | 1.74% | 5 | 41.67% |
| AI Assistant | 10 | 1.45% | 8 | 80% |
| Unassigned | 2 | 0.29% | 1 | 50% |

> ⚠️ **Watch Point:** Direct (335) still edges out Organic Search (315) as the largest channel — the same attribution gap as prior cycles. Organic Search remains by far the most *engaged* channel at 66.35%.

**Consultant Note:** *Direct leading the mix is still a measurement problem, not a real one — untagged LinkedIn, email and AI links landing as Direct. UTM tags on everything we post fix it and would finally show the true weight of each channel.*
— Yogi, Digital Marketing Consultant

### 2.4 Top Pages (GA4)
**Embed:** `Page and Session Durations.png`
*Totals: 1,351 views · 509 active users · 2.65 views/active user · 1m 06s avg engagement/active user · 4,041 events.*

| # | Page | Views | Active Users | Avg Engagement Time |
|---|---|---|---|---|
| 1 | Manufacturer & Global Supplier of Speciality Resins (Home) | 323 (23.91%) | 178 | 34s |
| 2 | Contact NSPC | Connect with Global Polymer Experts | 121 (8.96%) | 76 | 38s |
| 3 | Ether vs Ester Bonds: Why One Lasts in Coatings | 75 (5.55%) | 50 | 13s |
| 4 | Understanding Cathodic Disbondment in Corrosion Protection | 66 (4.89%) | 36 | 1m 23s |
| 5 | Specialty Polymers & Coatings Products | 59 (4.37%) | 39 | 44s |
| 6 | SIMPLIFIED: Paint Technology 101 | 51 (3.77%) | 39 | 20s |
| 7 | About NSPC | Pioneers in CNSL Technology | 34 (2.52%) | 25 | 1m 45s |
| 8 | Pioneering CNSL Technology in Epoxy Manufacturing | 32 (2.37%) | 22 | 56s |

**Consultant Note:** *Contact NSPC is the #2 page at 38 seconds — people are reaching intent and staying. The Cathodic Disbondment and About pages hold attention longest (1m 23s, 1m 45s). The Ether vs Ester page pulls strong views but only 13 seconds of dwell, which ties straight to the search gap below.*
— Yogi, Digital Marketing Consultant

### 2.5 Top Search Queries (GSC)
**Embed:** `Search Queries Leading to the website.png`

| Query | Clicks | Impressions |
|---|---|---|
| nadkarni specialty polymers | 4 | 10 |
| paint technology | 3 | 184 |
| cathodic disbondment | 3 | 148 |
| ether vs ester | 2 | 3,124 |
| cathodic disbondment test | 2 | 79 |
| nadkarni | 2 | 60 |
| ester vs ether | 1 | 3,437 |

> 🚨 **Critical opportunity:** The ester/ether queries are still a mountain of impressions for almost no clicks — **ester vs ether: 3,437 impressions, 1 click; ether vs ester: 3,124 impressions, 2 clicks.** The ranking exists and the demand is huge; the title and meta description still aren't earning the click. This remains the single highest-leverage SEO fix on the site.

---

## 📊 SECTION 3 — vs. LAST PERIOD (Sep 15 – Oct 14, 2026)
*Two real values side by side, direction arrow only — no computed percentages.*

### LinkedIn
| Metric | Sep–Oct | Oct–Nov | Dir |
|---|---|---|---|
| Impressions | 4,181 | 1,983 | ▼ |
| Reactions | 100 | 56 | ▼ |
| Comments | 3 | 1 | ▼ |
| Reposts | 0 | 0 | → |
| Total Followers | 1,345 | 1,345 | → |
| New Followers | 31 | 14 | ▼ |
| Page Views | 136 | 92 | ▼ |
| Unique Visitors | 58 | 32 | ▼ |
| CTA Button Clicks | 0 | 0 | → |

### Google Analytics
| Metric | Sep–Oct | Oct–Nov | Dir |
|---|---|---|---|
| Active Users | 879 | 509 | ▼ |
| New Users | 885 | 480 | ▼ |
| Sessions | 1,027 | 688 | ▼ |
| Engaged Sessions | 474 | 339 | ▼ |
| Direct (sessions) | 630 | 335 | ▼ |
| Organic Search (sessions) | 346 | 315 | ▼ |
| AI Assistant (sessions) | 13 | 10 | ▼ |
| Referral (sessions) | 5 | 12 | ▲ |
| India (active users) | 463 | 234 | ▼ |
| United States (active users) | 181 | 99 | ▼ |
| New Zealand (active users) | 22 | 33 | ▲ |
| China (active users) | 13 | 23 | ▲ |

**✅ Held up or improved:** Referral sessions up; New Zealand and China audiences grew; engagement quality on Organic Search stayed strong (66%).
**⚠️ Down this cycle:** LinkedIn reach, reactions, comments, visitors; website active/new users, sessions, engaged sessions; India and US audiences; CTA still zero.

---

## 🚦 SECTION 4 — PRIORITY ACTIONS

### 🔴 HIGH
1. **Fix the Ethers vs Esters meta title + description.** 6,500+ combined impressions on the ester/ether queries, 3 clicks. Rewrite the title and meta to match search intent, and add a Spanish meta description (Spanish variants have appeared in prior cycles).
2. **Fix the LinkedIn CTA button.** Zero clicks for seven cycles. Change the label and point it at a specific landing page, not the homepage.
3. **Rebuild LinkedIn content momentum.** 7 posts, reach down 54%, followers net flat. Review what drove reach in stronger months and return to that format — prioritise posts that earn comments.

### 🟡 MEDIUM
1. **Add UTM tags to every posted link.** Direct is still ~49% of sessions — tag LinkedIn, email and campaign links so real channel performance stops hiding inside Direct.
2. **Convert the US audience.** 99 US users at only 27.93% engagement — tune US-facing meta/CTAs so the second-largest market actually converts.
3. **Diagnose the broad traffic dip.** Both channels fell together this month; confirm whether it's seasonal or a content-cadence effect before next cycle.

### 🟢 LOW
1. **Watch emerging geographies** — New Zealand and China grew while Japan and the US dipped; monitor for a second month before acting.
2. **Broaden reach beyond Mumbai** (32% of followers) toward Delhi, Pune, Ahmedabad and Vadodara industrial clusters.

---

## 🔧 SECTION 5 — TECHNICAL SEO TRACKER
*(Status carried from the engagement tracker — update only if a new screenshot is provided.)*

| Item | Scope | Status |
|---|---|---|
| Ethers vs Esters meta title/description rewrite | 1 key page | 🔴 Priority (outstanding) |
| Spanish meta descriptions | Ethers/Esters, Cathodic Disbondment | 🔴 Priority |
| H1 tags missing | 45 product pages | 🟡 In Progress |
| Word count < 300 words | 54 product pages | 🟡 In Progress |
| Multiple meta description conflicts | 74 pages | 🟡 In Progress |
| Page speed | Site-wide | ✅ Fixed Jul 2026 |
| Core Web Vitals — Mobile | 56 URLs | ✅ Clean Jul 2026 |
| HTTPS | All URLs | ✅ Secured |
| llms.txt | Site-wide | ✅ Implemented |
| LocalBusiness schema | Homepage | ✅ Implemented |

Homepage on-page (as previously verified): **Title** "Manufacturer & Global Supplier of Speciality Resins | NSPC" · **H1** "Bio-Based Epoxy Resins & Specialty Polymers Manufacturer in India."

---

## 🎨 DESIGN SYSTEM (match the existing tabs exactly)

```css
--navy:#003366; --teal:#006B6B; --green:#1B5E20; --green-lt:#E8F5E9;
--amber:#B8860B; --amber-lt:#FFF8E1; --red:#C62828; --red-lt:#FFEBEE;
--blue-lt:#E3F2FD; --grey-bg:#F5F5F5; --white:#FFFFFF; --dark-txt:#212121; --sub-txt:#555555;
```
Trend marks: ▲ green `#1B5E20` · ▼ red `#C62828` · → amber `#B8860B`.
Callouts: 💡 Insight (teal/`--blue-lt`) · ⚠️ Watch Point (amber/`--amber-lt`) · 🚨 Critical (red/`--red-lt`) · ⭐ Win (green/`--green-lt`).

**Consultant Note component:**
```css
.consultant-note{border-left:12px solid #003366;background:#EEF2F7;padding:20px 24px;margin:24px 0;border-radius:0 8px 8px 0;font-style:italic;}
.consultant-note .signature{display:block;margin-top:12px;font-weight:bold;font-style:normal;color:#003366;font-size:.875rem;}
```
Signature on every note: `— Yogi, Digital Marketing Consultant` (7 notes total this tab — keep them tight).

---

## 🧩 BOLT TECHNICAL SPEC

- **Charts:** Impressions trend (line), Follower trend (line), Visitor desktop vs mobile (line), Traffic by channel (bar/donut), Geographic (bar). Brand palette, lightweight, responsive.
- **KPI cards:** count-up on scroll into view.
- **Images:** all 13 embedded, italic grey caption *Source: [filename]*, lightbox (Escape to close).
- **Sub-nav:** sticky pills that scroll to each section.
- **Responsive:** mobile-friendly; tables scroll horizontally on small screens.
- **Isolation:** new tab only; no edits to any existing tab, shared component, global style, or script. If a shared style must change, duplicate it scoped to this tab.
- **Latest flag:** this tab is the newest/rightmost and the default-highlighted "latest" period.

---

## ✅ DEFINITION OF DONE

- [ ] New tab **"Oct 15 through Nov 14"** added rightmost and marked latest; all existing tabs untouched.
- [ ] Hero with 8 KPI cards (4 LinkedIn + 4 Web), count-up.
- [ ] Sticky sub-nav (6 pills).
- [ ] All 13 screenshots embedded, captioned, lightbox-enabled, in the right sections.
- [ ] Every number matches the screenshots exactly — nothing computed, estimated, or invented.
- [ ] vs-last-period tables use direction arrows only (no invented %).
- [ ] 7 consultant notes, callout types where specified, priority-action cards.
- [ ] Footer data-source index; mobile responsive; charts render; no console errors; existing dashboard verified unbroken.

---

## 📁 FOOTER — DATA SOURCE INDEX

| Section | Source file |
|---|---|
| LinkedIn — Content Highlights | Highlights.png, Highlight Metrics.png |
| LinkedIn — Follower Growth | Follower Highlights.png, Follower Metrics.png, Followers Location.png |
| LinkedIn — Visitor Metrics | Visitor Highlights.png, Visitor Metrics.png |
| LinkedIn — Competitive Benchmarking | Competitors.png |
| GA4 — Active Users | Active Users.png |
| GA4 — Geographic | Active users By Country.png |
| GA4 — Traffic by Channel | Session Traffic.png |
| GA4 — Top Pages | Page and Session Durations.png |
| GSC — Top Queries | Search Queries Leading to the website.png |

*All metrics are transcribed directly from the source screenshots for Oct 15 – Nov 14, 2026. No figures are estimated or generated.*

---

*Prepared by Yogi (Yogesh Shinde), Spectrum Infinite, for Nadkarni Speciality Polymers & Coatings Pvt. Ltd. via Team B-Social.*
