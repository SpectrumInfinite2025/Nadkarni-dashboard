# NSPC Reporting Dashboard — NEW TAB BUILD PROMPT
## Period: August 15 – September 14, 2026
## Tab Label: **"Aug 15 through Sep 14"**

> **Paste this entire file into Bolt as the build instruction for the NSPC reporting dashboard.**
> Live project: **https://nadkarni-reporting-dashboard.bolt.host/**

---

## ⚠️ CARDINAL RULE — READ FIRST

You are working on a **live, existing** project at **https://nadkarni-reporting-dashboard.bolt.host/**. Every existing tab, its data, its styles, its scripts, and its layout **must remain 100% untouched**. Your **only** task is to add **one new tab** labelled **"Aug 15 through Sep 14"** for the Aug 15 – Sep 14, 2026 reporting period, inserted to the **right** of the existing tabs.

If you are not certain you can do this without affecting existing code, **STOP and describe your plan before writing a single line.**

---

## 🖼️ IMAGE MANIFEST — embed every image, exact placement

All 16 screenshots must be **physically embedded as `<img>`** (not linked, not described), each captioned below in italic grey as *Source: [filename]*, each lightbox-enabled (click to expand, Escape to close), and each accompanied by its extracted data rendered as interactive UI (KPI cards / tables / charts).

### LinkedIn images

| # | Filename | Section placement |
|---|---|---|
| 1 | `Highlights screenshot.png` | 1.1 Content Highlights (KPI block) |
| 2 | `Highlight Metrics.png` | 1.1 Content Highlights (impressions trend chart) |
| 3 | `Follower Highlights.png` | 1.2 Follower Growth |
| 4 | `Follower Demographics.png` | 1.2 Follower Growth (location breakdown) |
| 5 | `Visitor Highlights.png` | 1.3 Visitor Metrics |
| 6 | `Visitor Metrics.png` | 1.3 Visitor Metrics (desktop vs mobile chart) |
| 7 | `Competitor Highlights.png` | 1.5 Competitive Benchmarking |
| 8 | `Competitor Comparison.png` | 1.5 Competitive Benchmarking (peer table) |

*Note: `Competitor Comparison.png` is filed under the GA – SEO folder but is LinkedIn "Compare growth" data — place it in Section 1.5.*

### Google Analytics / Search Console images

| # | Filename | Section placement |
|---|---|---|
| 9 | `Active users during the period.png` | 2.1 GA4 Active Users |
| 10 | `Active users by Country.png` | 2.2 Geographic Performance |
| 11 | `Traffic Acquisition by Source.png` | 2.3 Traffic Acquisition (channel group) |
| 12 | `Source Traffic Breakdown.png` | 2.3 Traffic Acquisition (manual source) |
| 13 | `Branded Vs Non Branded.png` | 2.4 Search Console Performance (branded split) |
| 14 | `Image Generating Traffic.png` | 2.4 Search Console Performance (image search) |
| 15 | `Queries Leading to the site.png` | 2.5 Top Queries |
| 16 | `Content Performance.png` | 2.6 Top Pages |

---

## 🧱 TAB STRUCTURE (follow exactly)

```
HERO
  └─ Full-width banner (navy → teal gradient), title "Aug 15 through Sep 14 · 2026"
  └─ 8 KPI cards (4 LinkedIn + 4 Web), count-up animation

INTERNAL SUB-NAVIGATION (sticky pills)
  [ Overview ] [ LinkedIn ] [ Google Analytics ] [ Technical SEO ]
  [ vs. Last Period ] [ Consultant Notes ]

SECTION 1 — LINKEDIN ANALYTICS
SECTION 2 — GOOGLE ANALYTICS & SEARCH CONSOLE
SECTION 3 — TECHNICAL SEO
SECTION 4 — vs. LAST PERIOD (Jul 15 – Aug 14, 2026)
SECTION 5 — PRIORITY ACTIONS
FOOTER — Data Source Index
```

---

## 🎯 HERO — 8 KPI CARDS

**Period label on banner:** `August 15 – September 14, 2026`
**Sub-label:** `Reporting cycle 6 · Prepared by Yogi, Digital Marketing Consultant`

### LinkedIn KPIs (4)

| Metric | Value | Trend vs last period |
|---|---|---|
| Impressions | **5,162** | ▼ 79.1% |
| Reactions | **100** | ▼ 77.2% |
| Total Followers | **1,319** | ▲ +38 (33 new) |
| Page Views | **166** | ▼ 37.4% |

### Web KPIs (4)

| Metric | Value | Trend vs last period |
|---|---|---|
| Active Users | **841** | ▲ 47.0% |
| New Users | **838** | ▲ 48.3% |
| Sessions | **975** | ▲ ~19% |
| Engagement Rate | **46.46%** | — |

**Overview framing (one short intro paragraph under the hero):**
This cycle splits in two directions. The website had its strongest month of the year — active users up 47%, new users up 48%, driven by India (+31%) and a doubling of the US audience (+97%). LinkedIn, by contrast, cooled sharply off last cycle's viral peak: impressions fell 79% and engagement followed. Both stories are real and both belong in this report.

---

## 📘 SECTION 1 — LINKEDIN ANALYTICS
*Data for 8/15/2026 – 9/14/2026 (visitor metrics: 8/16 – 9/14)*

### 1.1 Content Highlights
**Embed:** `Highlights screenshot.png`, `Highlight Metrics.png`

| Metric | Value | vs last period |
|---|---|---|
| Impressions | 5,162 (100% organic, 0 sponsored) | ▼ 79.1% |
| Reactions | 100 | ▼ 77.2% |
| Comments | 1 | ▼ 95.5% |
| Reposts | 0 | ▼ 100% |

Impressions trend (from `Highlight Metrics.png`): organic only; peaks around Aug 20 (~410) and Sep 4 (~500), troughing near Aug 30 (~40). Render as a line chart matching the screenshot shape.

> ⚠️ **Watch Point:** Engagement dropped across every content metric. Last cycle's 24,705 impressions were an outlier peak — this is a return toward baseline, not a collapse, but the gap is large enough to diagnose.

**Consultant Note:**
> *"Last month's 24,705 impressions were a spike, not the new normal — one or two posts carried that number. This month is closer to where the page actually sits without a breakout post. 5,162 organic impressions off 12 posts tells me the cadence is fine; the hook isn't landing. I'd rather fix what makes a post travel than chase the peak again."*
> — Yogi, Digital Marketing Consultant

### 1.2 Follower Growth
**Embed:** `Follower Highlights.png`, `Follower Demographics.png`

| Metric | Value | vs last period |
|---|---|---|
| Total Followers | 1,319 | ▲ +38 |
| New Followers (last 31 days) | 33 | ▼ 77.2% |

**Follower demographics by location (top 10):**

| Location | Followers | Share |
|---|---|---|
| Mumbai Metropolitan Region, India | 420 | 31.8% |
| Greater Delhi Area, India | 62 | 4.7% |
| Pune/Pimpri-Chinchwad Area, India | 61 | 4.6% |
| Greater Ahmedabad Area, India | 40 | 3.0% |
| Greater Bengaluru Area, India | 35 | 2.7% |
| Greater Vadodara Area, India | 29 | 2.2% |
| Greater Chennai Area, India | 29 | 2.2% |
| Greater Hyderabad Area, India | 25 | 1.9% |
| Greater Istanbul, Türkiye | 24 | 1.8% |
| Greater Kolkata Area, India | 13 | < 1% |

**Consultant Note:**
> *"33 new followers in a quiet content month is slower than I want, but the audience we are keeping is the right one — Mumbai, Pune, Ahmedabad, Vadodara are exactly the coatings and chemicals belts we are selling into. Istanbul in the top ten is a nice tell that the Nordmann and Paint Istanbul work is registering."*
> — Yogi, Digital Marketing Consultant

### 1.3 Visitor Metrics
**Embed:** `Visitor Highlights.png`, `Visitor Metrics.png`

| Metric | Value | vs last period |
|---|---|---|
| Page Views | 166 | ▼ 37.4% |
| Unique Visitors | 51 | ▼ 50.5% |
| Custom Button Clicks | **0** | — (5th consecutive cycle at zero) |

Device split (from `Visitor Metrics.png`): Desktop 83 page views / Mobile 83 page views — an even split.

> 🚨 **Critical:** The LinkedIn page CTA button has now logged **zero clicks for five straight cycles.** This is a fixable configuration/label problem, not an audience problem.

**Consultant Note:**
> *"Five cycles. Zero button clicks. At this point the button is decoration. The label and the destination both need to change — 'Visit website' pointed at the homepage is not a reason to click. I'll keep flagging this every month until it moves."*
> — Yogi, Digital Marketing Consultant

### 1.4 Search Appearance
*No LinkedIn search-appearance screenshot was provided for this cycle — section omitted. Do not fabricate figures.*

### 1.5 Competitive Benchmarking
**Embed:** `Competitor Highlights.png`, `Competitor Comparison.png`

**Competitor highlights (last 31 days):** 1 comment on posts (▼93% vs competitors) · 33 new followers (▼91.2% vs competitors).

**Compare growth — peer table (last 31 days):**

| Company | Followers | New Followers | Posts | Comments | Reactions |
|---|---|---|---|---|---|
| Atul Ltd | 149,170 | 1.8K (▼16.9%) | 15 (▼11.8%) | 70 (▲18.6%) | 4.2K (▼36.3%) |
| Prakash Chemicals International | 32,666 | 311 (▼19.2%) | 7 (▼46.2%) | 4 (▼71.4%) | 373 (▼62.7%) |
| Cardolite Corporation | 6,314 | 108 (▼39%) | 4 (▼42.9%) | 4 (▼50%) | 223 (▼39.9%) |
| Macro Polymers Pvt. Ltd. – India | 4,984 | 40 (▼14.9%) | 1 | 1 | 53 (▲1,666.7%) |
| **Nadkarni SPC (You)** | **1,323** | **33 (▼77.2%)** | **12 (0%)** | **1 (▼95.5%)** | **100 (▼77.2%)** |

**Consultant Note:**
> *"Here's the honest read: we published 12 posts — more than Prakash, Cardolite and Macro combined on a per-post basis — so the problem is not effort, it's pull. The whole peer set is down this month, Cardolite is our real like-for-like competitor and they are only putting out four posts. We are outworking the segment. We need to out-interest it."*
> — Yogi, Digital Marketing Consultant

---

## 📗 SECTION 2 — GOOGLE ANALYTICS & SEARCH CONSOLE
*GA4 + Google Search Console · Aug 15 – Sep 14, 2026*

### 2.1 GA4 Active Users
**Embed:** `Active users during the period.png`

| Metric | Value | vs previous period |
|---|---|---|
| Active Users | 841 | ▲ 47.0% |
| Views | ~2K (as displayed) | ▲ 24.5% |
| New Users | 838 | ▲ 48.3% |

(Render the daily active-users line against the Plastics & Polymers peer median band shown in the screenshot — NSPC tracks at/above peer median for most of the window.)

**Consultant Note:**
> *"This is the number I'd lead a client call with. 47% growth in active users and we're sitting at or above the peer median for our industry on most days. The website is doing the heavy lifting this cycle while LinkedIn catches its breath."*
> — Yogi, Digital Marketing Consultant

### 2.2 Geographic Performance
**Embed:** `Active users by Country.png`

| Country | Active Users | Trend |
|---|---|---|
| India | 469 | ▲ 31.4% |
| United States | 132 | ▲ 97.0% |
| Japan | 57 | ▲ ~714% |
| Singapore | 31 | ▲ 14.8% |
| France | 21 | ▲ ~425% |
| New Zealand | 19 | ▲ ~1,800% |
| China | 11 | ▲ 83.3% |

> ⭐ **Win:** The US audience nearly doubled, and Japan, France and New Zealand jumped from a small base. International discovery is widening.

**Consultant Note:**
> *"The US doubling is the headline, but it comes with a catch we already know — US visitors see us in search and don't click through at the rate they should. The traffic is arriving; the US-facing copy and meta still need to earn the click."*
> — Yogi, Digital Marketing Consultant

### 2.3 Traffic Acquisition
**Embed:** `Traffic Acquisition by Source.png`, `Source Traffic Breakdown.png`

**By channel (total 975 sessions · 453 engaged · 46.46% engagement rate · 40s avg engagement · 5.20 events/session):**

| Channel | Sessions | Share | Engaged | Engagement Rate | Avg Engagement Time |
|---|---|---|---|---|---|
| Direct | 587 | 60.21% | 233 | 39.69% | 17s |
| Organic Search | 333 | 34.15% | 197 | 59.16% | 1m 21s |
| Organic Social | 27 | 2.77% | 13 | 48.15% | 43s |
| AI Assistant | 15 | 1.54% | 6 | 40.00% | 1m 19s |
| Unassigned | 6 | 0.62% | 0 | 0% | 56s |
| Referral | 5 | 0.51% | 3 | 60.00% | 38s |

**By manual source (sessions):** google 303 · bing 24 · chatgpt.com 15 · linkedin.com 13 · facebook.com 5 · cn.bing.com 4 · l.facebook.com 4.

> ⚠️ **Watch Point:** Direct traffic jumped to 60% of sessions (previous cycles were organic-dominated at 61–73%). This usually signals untagged links, dark social, or AI referrals being misattributed as Direct. Organic Search is still the most *engaged* channel (59% engagement, 1m 21s on page).

> 💡 **Insight:** AI Assistant sessions (15) plus chatgpt.com as a manual source (15) show the AEO work is converting into real visits — small but growing, and highly engaged (1m 19s).

**Consultant Note:**
> *"Two things to call out. First, Direct at 60% is not a victory lap — it's a measurement gap. We're almost certainly losing attribution on LinkedIn and AI clicks that land as 'Direct.' UTM tags on every link we post fix most of this. Second, people arriving from ChatGPT are spending over a minute on the page. That's the AEO bet paying off."*
> — Yogi, Digital Marketing Consultant

### 2.4 Search Console Performance
**Embed:** `Branded Vs Non Branded.png`, `Image Generating Traffic.png`

- **Branded vs non-branded clicks:** Branded 19% · Non-branded 81%.
- **Additional traffic sources:** Image search — 17 clicks.

*Note: No aggregate GSC performance chart (total clicks / impressions / CTR / avg position) was supplied this cycle. Show only the branded split and image-search figure above — do not populate aggregate totals.*

> ⭐ **Win:** 81% of search clicks are non-branded — people are finding NSPC through what it *does*, not just its name. That's the healthy ratio for a company building topical authority.

**Consultant Note:**
> *"81% non-branded is the number I'm proudest of on the SEO side. It means the phenalkamine and CNSL content is pulling in people who've never heard of Nadkarni. And 17 clicks from image search alone — with almost no deliberate image SEO — tells me alt text and filenames are low-hanging fruit."*
> — Yogi, Digital Marketing Consultant

### 2.5 Top Queries
**Embed:** `Queries Leading to the site.png`

| Query (grouped) | Clicks | Trend |
|---|---|---|
| nadkarni specialty polymers *(incl. nadkarni speciality polymers & coatings pvt. ltd)* | 13 | ▼ 43% |
| ether vs ester *(difference between ether and ester, ester bond vs ether bond, ester vs ether…)* | 9 | ▲ 125% |
| paint technology *(paint tech)* | 8 | ▲ 33% |
| nadkarni *(prasad nadkarni)* | 6 | ▲ 50% |
| ester and ether *(ethers and esters, **enlace ester y eter**, enlaces ester y eter, enlace eter y ester)* | 6 | ▲ 20% |

> 💡 **Insight:** The ether/ester query cluster is up 125% and now includes **Spanish-language variants** ("enlace ester y eter"). The demand is real and multilingual — but the landing page's meta is still not built to capture it.

### 2.6 Top Pages
**Embed:** `Content Performance.png`

| Page | URL | Clicks | Trend |
|---|---|---|---|
| Homepage — Manufacturer & Global Supplier of Speciality Resins | nadkarnispc.com/ | 63 | ▼ 28% |
| Ethers vs. Esters: Bonds That Last! | /ethers-vs-esters-bonds-that-last/ | 26 | ▲ 30% |
| SIMPLIFIED: Paint Technology 101 | /simplified-paint-technology-101/ | 24 | ▼ 17% |
| Specialty Polymers & Coatings Products | /products/ | 13 | ▲ 8% |
| Understanding Cathodic Disbondment | /understanding-cathodic-disbondment-a-comprehensive-exploration/ | 13 | ▼ 38% |

**Consultant Note:**
> *"The Ethers vs Esters page is the one to watch — page clicks up 30%, the query cluster up 125%, Spanish searches showing up. This page has wanted a meta rewrite for four cycles. The traffic is knocking; we keep leaving the door half-shut."*
> — Yogi, Digital Marketing Consultant

---

## 🔧 SECTION 3 — TECHNICAL SEO

### 3.1 Core Web Vitals
*No new Core Web Vitals screenshot this cycle. Carry forward the confirmed status: Mobile CWV — 56 "Good" URLs, clean sweep (fixed Jul 2026). Page speed fixed Jul 2026 (was 11.3s). Mark as ✅ maintained.*

### 3.2 On-Page Work Tracker

| Item | Scope | Status |
|---|---|---|
| H1 tags missing | 45 product pages | 🟡 In Progress |
| Word count < 300 words | 54 product pages | 🟡 In Progress |
| Multiple meta description conflicts | 74 pages | 🟡 In Progress (WordPress plugin) |
| Ethers vs Esters meta title/description rewrite | 1 key page | 🔴 Priority (outstanding) |
| Spanish meta descriptions | Ethers/Esters, Cathodic Disbondment | 🔴 Priority (new) |
| Title tags | 9 + 3 pages | ✅ Fixed Mar 2026 |
| Missing / duplicate meta descriptions | 9 + 2 pages | ✅ Fixed Mar 2026 |
| Page speed (was 11.3s) | Site-wide | ✅ Fixed Jul 2026 |
| Core Web Vitals — Mobile | 56 URLs | ✅ Clean sweep Jul 2026 |
| HTTPS | All URLs | ✅ Secured |
| llms.txt | Site-wide | ✅ Implemented Mar 2026 |
| LocalBusiness schema | Homepage | ✅ Implemented Mar 2026 |

**Current homepage on-page (verified this cycle):**
- **Title:** Manufacturer & Global Supplier of Speciality Resins | NSPC
- **Meta description:** "Nadkarni Specialty Polymers & Coatings (NSPC) offers high-quality, sustainably derived Epoxy Resins, Phenalkamines & more—globally delivered for industrial use."
- **H1:** Bio-Based Epoxy Resins & Specialty Polymers Manufacturer in India
- **Positioning:** "Innovation in Sustainable Coatings Since the 1950s" · "A Step Away From Petrochemicals"

**Consultant Note:**
> *"The technical foundation is in good shape — speed, CWV, schema, HTTPS all green. The open work is content-level: H1s and thin word counts on product pages, and the meta conflicts the plugin is still sorting. None of it is urgent except the Ethers vs Esters rewrite, which has earned its red flag."*
> — Yogi, Digital Marketing Consultant

---

## 📊 SECTION 4 — vs. LAST PERIOD (Jul 15 – Aug 14, 2026)

### LinkedIn

| Metric | Jul–Aug 26 | Aug–Sep 26 | Δ |
|---|---|---|---|
| Impressions | 24,705 | 5,162 | ▼ 79.1% |
| Reactions | 438 | 100 | ▼ 77.2% |
| Comments | 22 | 1 | ▼ 95.5% |
| Reposts | 1 | 0 | ▼ 100% |
| Total Followers | 1,281 | 1,319 | ▲ +38 |
| New Followers | 145 | 33 | ▼ 77.2% |
| Page Views | 269 | 166 | ▼ 37.4% |
| Unique Visitors | 104 | 51 | ▼ 50.5% |
| CTA Button Clicks | 0 | 0 | → unchanged |

### Google Analytics

| Metric | Jul–Aug 26 | Aug–Sep 26 | Δ |
|---|---|---|---|
| Active Users | 576 | 841 | ▲ 47.0% |
| New Users | 562 | 838 | ▲ 48.3% |
| Sessions | 819 | 975 | ▲ ~19% |
| Organic Search share | 61.05% | 34.15% | ▼ (Direct now 60%) |
| Organic Social Sessions | 50 | 27 | ▼ 46% |
| AI Assistant Sessions | 12 | 15 | ▲ 25% |
| India Active Users | 358 | 469 | ▲ 31.4% |
| US Active Users | 67 | 132 | ▲ 97.0% |
| Singapore Active Users | 27 | 31 | ▲ 14.8% |

### Search Console

| Metric | Jul–Aug 26 | Aug–Sep 26 |
|---|---|---|
| Branded / Non-branded split | — | 19% / 81% |
| Image search clicks | — | 17 |
| Aggregate clicks / impressions / CTR / position | 338 / 31,500 / 1.1% / 8.5 | *not provided this cycle* |

**✅ What improved:** Website traffic across the board — active users, new users, sessions all up sharply; US audience doubled; AI-assistant discovery grew; non-branded search dominates at 81%.

**⚠️ Needs attention:** LinkedIn engagement fell back to baseline after last cycle's peak; Direct traffic share spiked (attribution gap); organic social dipped; CTA button still at zero.

**Consultant Note:**
> *"One side of the house is up 47%, the other is down 79%, and both are true. Last month LinkedIn had a viral moment and the site was quiet; this month it's the reverse. Averaged out, the trajectory is healthy — I just want the two channels peaking in the same month, not trading off."*
> — Yogi, Digital Marketing Consultant

---

## 🚦 SECTION 5 — PRIORITY ACTIONS

### 🔴 HIGH
1. **Rewrite the Ethers vs Esters meta title + description** — query cluster up 125%, page clicks up 30%, four cycles overdue. Add a Spanish meta description to capture "enlace ester y eter" demand.
2. **Fix the LinkedIn CTA button** — zero clicks for five consecutive cycles. Change both the label (give a reason to click) and the destination (a specific landing page, not the homepage).
3. **Diagnose the LinkedIn engagement drop** — 12 posts, impressions down 79%. Review which Jul–Aug posts drove the peak and rebuild that format; the cadence is fine, the hook isn't landing.

### 🟡 MEDIUM
1. **Add UTM tagging to every posted link** — Direct traffic at 60% signals lost attribution from LinkedIn and AI referrals. Tag links to reclaim the real channel picture.
2. **Capitalise on the US surge** — US active users doubled but US GSC CTR is historically weak. Tune US-intent meta/content so the doubled audience converts to clicks.
3. **Ship Spanish meta descriptions** — on Ethers/Esters and Cathodic Disbondment, where Spanish queries are now appearing.

### 🟢 LOW
1. **Image SEO quick win** — image search already drives 17 clicks with no deliberate effort; add descriptive alt text and filenames to product and blog imagery.
2. **Monitor emerging geographies** — Japan, France, New Zealand jumped from a small base; watch for a second month before investing in localisation.
3. **Broaden follower reach beyond Mumbai** — 31.8% of followers are Mumbai-concentrated; target Delhi, Pune, Ahmedabad and Vadodara industrial clusters in content distribution.

---

## 🎨 DESIGN SYSTEM (apply to the new tab)

```css
--navy:      #003366
--teal:      #006B6B
--green:     #1B5E20
--green-lt:  #E8F5E9
--amber:     #B8860B
--amber-lt:  #FFF8E1
--red:       #C62828
--red-lt:    #FFEBEE
--blue-lt:   #E3F2FD
--grey-bg:   #F5F5F5
--white:     #FFFFFF
--dark-txt:  #212121
--sub-txt:   #555555
```

Trend indicators: ▲ green `#1B5E20` · ▼ red `#C62828` · → amber `#B8860B`

**Callout boxes (4 types):**
- 💡 Insight → teal border, `--blue-lt` bg
- ⚠️ Watch Point → amber border, `--amber-lt` bg
- 🚨 Critical → red border, `--red-lt` bg
- ⭐ Win → green border, `--green-lt` bg

**Consultant Note component:**
```css
.consultant-note {
  border-left: 12px solid #003366;
  background: #EEF2F7;
  padding: 20px 24px;
  margin: 24px 0;
  border-radius: 0 8px 8px 0;
  font-style: italic;
}
.consultant-note .signature {
  display: block;
  margin-top: 12px;
  font-weight: bold;
  font-style: normal;
  color: #003366;
  font-size: 0.875rem;
}
```
Signature on every note: `— Yogi, Digital Marketing Consultant`

---

## 🧩 BOLT TECHNICAL SPEC

- **Charts:** Impressions trend (line), Visitor desktop vs mobile (line), Traffic-by-channel (bar or donut), Geographic (bar), Branded vs non-branded (donut 19/81). Use the brand palette above; keep them lightweight and responsive.
- **KPI cards:** count-up animation on scroll into view.
- **Images:** every screenshot embedded as `<img>`, italic grey caption *Source: [filename]*, lightbox on click (Escape to close).
- **Sub-navigation:** sticky pill nav that scrolls to each section.
- **Responsiveness:** fully mobile-friendly; tables scroll horizontally on small screens.
- **Consultant notes:** minimum 10 instances (one after every major sub-section) — this tab contains 11.
- **Isolation:** new tab only; no edits to any existing tab, shared component, global style, or script that another tab depends on. If a shared style must change, duplicate it scoped to the new tab instead.

---

## ✅ DEFINITION OF DONE

- [ ] New tab **"Aug 15 through Sep 14"** added to the right of existing tabs; all existing tabs untouched.
- [ ] Hero banner with 8 KPI cards (4 LinkedIn + 4 Web), count-up animated.
- [ ] Sticky sub-navigation with 6 pills.
- [ ] All 16 screenshots embedded, captioned, lightbox-enabled, in correct sections.
- [ ] All data tables populated with the exact figures in this prompt (no rounding beyond what's shown, no invented numbers).
- [ ] 11 consultant notes rendered in the signed component.
- [ ] 4 callout types used where specified.
- [ ] vs-last-period tables with ▲▼ colour coding.
- [ ] 9 priority-action cards (3 red / 3 amber / 3 green).
- [ ] Footer data-source index.
- [ ] Mobile responsive, charts render, no console errors.
- [ ] Existing dashboard verified unbroken after build.

---

## 📁 FOOTER — DATA SOURCE INDEX

| Section | Source file |
|---|---|
| LinkedIn — Content Highlights | Highlights screenshot.png, Highlight Metrics.png |
| LinkedIn — Follower Growth | Follower Highlights.png, Follower Demographics.png |
| LinkedIn — Visitor Metrics | Visitor Highlights.png, Visitor Metrics.png |
| LinkedIn — Competitive Benchmarking | Competitor Highlights.png, Competitor Comparison.png |
| GA4 — Active Users | Active users during the period.png |
| GA4 — Geographic | Active users by Country.png |
| GA4 — Traffic Acquisition | Traffic Acquisition by Source.png, Source Traffic Breakdown.png |
| GSC — Performance | Branded Vs Non Branded.png, Image Generating Traffic.png |
| GSC — Top Queries | Queries Leading to the site.png |
| GSC — Top Pages | Content Performance.png |
| On-page SEO (homepage) | nadkarnispc.com (fetched 5 Oct 2026) |

*All metrics in this report are transcribed directly from the source screenshots for the Aug 15 – Sep 14, 2026 reporting period. No figures are estimated or AI-generated.*

---

*Prepared by Yogi (Yogesh Shinde), Creative Coordinator & Digital Marketing Specialist — Spectrum Infinite, for Nadkarni Speciality Polymers & Coatings Pvt. Ltd. via Team B-Social.*
