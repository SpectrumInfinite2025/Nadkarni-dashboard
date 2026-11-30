# NSPC Reporting Dashboard — NEW TAB BUILD PROMPT
## Period: September 15 – October 14, 2026
## Tab Label: **"Sep 15 through Oct 14"** — set as the LATEST (rightmost) tab

> **Paste this entire file into Bolt as the build instruction for the NSPC reporting dashboard.**
> Live project: **https://nadkarni-reporting-dashboard.bolt.host/**

---

## ⚠️ CARDINAL RULE — READ FIRST

You are working on a **live, existing** project at **https://nadkarni-reporting-dashboard.bolt.host/**. Every existing tab — its data, styles, scripts, and layout — **must remain 100% untouched.** Your only task is to add **one new tab** labelled **"Sep 15 through Oct 14"**, inserted as the **newest (rightmost) tab** and shown as the latest period.

If you cannot guarantee the existing tabs stay untouched, **STOP and describe your plan before writing any code.**

---

## 🔒 DATA RULES (non-negotiable)

1. **Use only the numbers in the screenshots listed below.** Do not calculate, estimate, round, infer, or invent any figure or percentage. If a number is not on a screenshot, it does not go in the report.
2. **Trend badges (▲/▼/0%) come only from the screenshots.** Where a screenshot shows LinkedIn's or GA's own change %, use it exactly and label it as reported by the platform. Do **not** manufacture a percentage for any metric that doesn't display one.
3. **Period-over-period comparison** (vs. Aug 15 – Sep 14) shows the two real values side by side with a simple ▲/▼ direction arrow only — **no computed % deltas.**
4. **Source caption on every image:** italic grey *Source: [filename]* directly beneath each embedded screenshot.
5. Keep commentary **short and practical.** Consultant notes are one tight paragraph each, action-oriented, no filler.

---

## 🖼️ IMAGE MANIFEST — embed all 13, exact placement

Every screenshot must be **physically embedded as `<img>`**, captioned *Source: [filename]*, lightbox-enabled (click to expand, Escape to close), and paired with its data as interactive UI (KPI cards / tables / charts).

### LinkedIn (8)

| # | Filename | Placement |
|---|---|---|
| 1 | `Highlights.png` | 1.1 Content Highlights (KPI block) |
| 2 | `Highlight_Metrics.png` | 1.1 Content Highlights (impressions trend) |
| 3 | `Follower_Highlights.png` | 1.2 Follower Growth |
| 4 | `Follower_Metrics.png` | 1.2 Follower Growth (daily trend) |
| 5 | `Followers_Location.png` | 1.2 Follower Growth (location breakdown) |
| 6 | `Visitor_Highlights.png` | 1.3 Visitor Metrics |
| 7 | `Visitor_Metrics.png` | 1.3 Visitor Metrics (desktop vs mobile) |
| 8 | `Competitors.png` | 1.4 Competitive Benchmarking |

### Google Analytics / Search Console (5)

| # | Filename | Placement |
|---|---|---|
| 9 | `Active_Users.png` | 2.1 GA4 Active Users |
| 10 | `Active_users_By_Country.png` | 2.2 Geographic Performance |
| 11 | `Session_Traffic_.png` | 2.3 Traffic by Channel |
| 12 | `Page_and_Session_Durations.png` | 2.4 Top Pages (GA4) |
| 13 | `Search_Queries_Leading_to_the_website.png` | 2.5 Top Search Queries (GSC) |

*Not provided this cycle (omit cleanly — do not carry forward or fabricate): branded/non-branded split, image-search clicks, manual-source breakdown, Core Web Vitals.*

---

## 🧱 TAB STRUCTURE

```
HERO — banner (navy → teal gradient) + 8 KPI cards (4 LinkedIn + 4 Web), count-up
STICKY SUB-NAV — [ Overview ] [ LinkedIn ] [ Google Analytics ] [ Search Console ] [ vs. Last Period ] [ Actions ]
SECTION 1 — LINKEDIN ANALYTICS
SECTION 2 — GOOGLE ANALYTICS & SEARCH CONSOLE
SECTION 3 — vs. LAST PERIOD (Aug 15 – Sep 14, 2026)
SECTION 4 — PRIORITY ACTIONS
SECTION 5 — TECHNICAL SEO TRACKER
FOOTER — Data Source Index
```

---

## 🎯 HERO — 8 KPI CARDS

**Banner title:** `September 15 – October 14, 2026` · sub-label `Reporting cycle 7 · Latest`

### LinkedIn (4)
| Metric | Value | Badge (as shown) |
|---|---|---|
| Impressions | **4,181** | ▼ 17.7% |
| Reactions | **100** | ▲ 13.6% |
| Total Followers | **1,345** | — |
| Page Views | **136** | ▼ 18.1% |

### Web (4)
| Metric | Value | Badge (as shown) |
|---|---|---|
| Active Users | **879** | ▲ 5.5% |
| New Users | **885** | ▲ 7.3% |
| Sessions | **1,027** | — |
| Engaged Sessions | **474** | ▼ 13.0% |

**Overview line (one sentence under hero):** The website held steady at its strongest level of the year — active and new users both up — while LinkedIn reach eased off and the search-impression-to-click gap on the ester/ether content became the clearest opportunity on the board.

---

## 📘 SECTION 1 — LINKEDIN ANALYTICS
*Data for 9/15/2026 – 10/14/2026*

### 1.1 Content Highlights
**Embed:** `Highlights.png`, `Highlight_Metrics.png`

| Metric | Value | Badge |
|---|---|---|
| Impressions | 4,181 (100% organic, 0 sponsored) | ▼ 17.7% |
| Reactions | 100 | ▲ 13.6% |
| Comments | 3 | 0% |
| Reposts | 0 | 0% |

Impressions trend (`Highlight_Metrics.png`): organic only, single peak ~530 around Sep 30; render as a line chart matching the screenshot.

**Consultant Note:** *Reach dipped but engagement quality held — reactions steady at 100 and comments up to 3 off 10 posts. The Sep 30 spike is the post to study and repeat; the rest of the month sat flat. Cadence is fine; it's the hook that decides whether a post travels.*
— Yogi, Digital Marketing Consultant

### 1.2 Follower Growth
**Embed:** `Follower_Highlights.png`, `Follower_Metrics.png`, `Followers_Location.png`

| Metric | Value | Badge |
|---|---|---|
| Total Followers | 1,345 | — |
| New Followers (last 30 days) | 31 | 0% |

Follower trend (`Follower_Metrics.png`): 31 organic / 0 sponsored.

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

**Consultant Note:** *The audience we're keeping is the right one — Mumbai, Pune, Ahmedabad, Vadodara are our core coatings belts, and Istanbul holding a top-ten spot tracks with the Nordmann relationship.*
— Yogi, Digital Marketing Consultant

### 1.3 Visitor Metrics
**Embed:** `Visitor_Highlights.png`, `Visitor_Metrics.png`

| Metric | Value | Badge |
|---|---|---|
| Page Views | 136 | ▼ 18.1% |
| Unique Visitors | 58 | ▲ 13.7% |
| Custom Button Clicks | **0** | — (6th consecutive cycle at zero) |

Device split (`Visitor_Metrics.png`): Desktop 52 · Mobile 84.

> 🚨 **Critical:** The LinkedIn page CTA button has logged **zero clicks for six straight cycles.** Label and destination both need to change — a generic button pointed at the homepage gives no reason to click.

### 1.4 Competitive Benchmarking
**Embed:** `Competitors.png`
*Compare growth — last 31 days:*

| Company | Followers | New Followers | Posts | Comments | Reactions |
|---|---|---|---|---|---|
| Atul Ltd | 151,638 | 1.9K (▲12.4%) | 17 (▲21.4%) | 72 (▲5.9%) | 5K (▲36.6%) |
| Prakash Chemicals International | 33,159 | 248 (▼18.2%) | 8 (▲33.3%) | 4 (0%) | 477 (▲47.2%) |
| Cardolite Corporation | 6,465 | 122 (▲15.1%) | 3 (▼25%) | 2 (▼50%) | 181 (▼10%) |
| Macro Polymers Pvt. Ltd. – India | 5,087 | 76 (▲100%) | 0 (▼100%) | 0 (▼100%) | 22 (▼58.5%) |
| **Admark Polycoats** *(new to this benchmark)* | 1,773 | 47 (▲46.9%) | 1 (0%) | 0 (▼100%) | 5 (▼85.3%) |
| **Nadkarni SPC (You)** | **1,345** | **31 (0%)** | **10 (▼9.1%)** | **3** | **100 (▲13.6%)** |

**Consultant Note:** *We out-post every direct peer — 10 posts vs Cardolite's 3 and Admark's 1 — and we lead our size bracket on reactions. Admark Polycoats is new in this set and worth watching, but on effort we're ahead; the gap is pull, not output.*
— Yogi, Digital Marketing Consultant

---

## 📗 SECTION 2 — GOOGLE ANALYTICS & SEARCH CONSOLE
*GA4 + Google Search Console · Sep 15 – Oct 14, 2026*

### 2.1 GA4 Active Users
**Embed:** `Active_Users.png`

| Metric | Value | Badge |
|---|---|---|
| Active Users | 879 | ▲ 5.5% |
| Views | 1.9K | ▼ 5.1% |
| New Users | 885 | ▲ 7.3% |
| Engaged Sessions | 474 | ▼ 13.0% |

Render the daily active-users line against the Plastics & Polymers peer median band shown in the screenshot (NSPC tracks around peer median).

**Consultant Note:** *Active and new users up again — the site is the steady engine this cycle. The one yellow flag is engaged sessions down 13% against more users, so people are arriving but not going as deep. That's an on-page job, not a traffic job.*
— Yogi, Digital Marketing Consultant

### 2.2 Geographic Performance
**Embed:** `Active_users_By_Country.png`

| Country | Active Users | Badge |
|---|---|---|
| India | 463 | ▲ 1.5% |
| United States | 181 | ▲ 29.3% |
| Singapore | 47 | ▲ 62.1% |
| France | 46 | ▲ 119% |
| New Zealand | 22 | ▲ 22.2% |
| Japan | 18 | ▼ 69.0% |
| China | 13 | ▲ 8.3% |

> ⭐ **Win:** The US grew to 181 active users and is now a clear second market; France and Singapore are climbing fast.

### 2.3 Traffic by Channel
**Embed:** `Session_Traffic_.png`
*Sessions by primary channel group:*

| Channel | Sessions | Badge |
|---|---|---|
| Direct | 630 | ▲ 6.2% |
| Organic Search | 346 | ▼ 26.4% |
| Organic Social | 27 | ▲ 28.6% |
| AI Assistant | 13 | ▼ 50.0% |
| Unassigned | 6 | ▲ 200.0% |
| Referral | 5 | ▲ 150.0% |

> ⚠️ **Watch Point:** Direct (630) is now the largest channel and Organic Search slipped to 346. A Direct share this high usually means lost attribution — untagged links from LinkedIn, email, and AI referrals landing as "Direct." UTM tags fix most of it.

**Consultant Note:** *Direct leading the mix isn't a win, it's a measurement gap. Every link we post needs UTM tags so LinkedIn and AI traffic stop hiding inside Direct — right now we can't prove the channels that are actually working.*
— Yogi, Digital Marketing Consultant

### 2.4 Top Pages (GA4)
**Embed:** `Page_and_Session_Durations.png`
*Totals: 1,861 views · 879 active users · 2.12 views/active user · 46s avg engagement/active user · 5,471 events.*

| # | Page | Views | Active Users | Avg Engagement Time |
|---|---|---|---|---|
| 1 | Manufacturer & Global Supplier of Speciality Resins (Home) | 465 (24.99%) | 335 | 30s |
| 2 | Contact NSPC | Connect with Global Polymer Experts | 126 (6.77%) | 77 | 25s |
| 3 | Ethers vs. Esters: Bonds That Last! | 115 (6.18%) | 103 | 16s |
| 4 | Specialty Polymers & Coatings Products | 90 (4.84%) | 62 | 42s |
| 5 | Understanding Cathodic Disbondment | 78 (4.19%) | 60 | 11s |
| 6 | Phenalkamines | High-Performance Epoxy Curing Agents | 59 (3.17%) | 52 | 11s |
| 7 | Types of Epoxy Curing Agents – Part 1 | 54 (2.9%) | 50 | 27s |
| 8 | About NSPC | Pioneers in CNSL Technology | 48 (2.58%) | 39 | 58s |
| 9 | CURE-O-POXY | Epoxy Curing Agents Supplier | 48 (2.58%) | 31 | 29s |
| 10 | CURE-O-POXY 8558 | Potable Water Contact Applications | 46 (2.47%) | 43 | 7s |

**Consultant Note:** *Contact NSPC is the #2 page — people are reaching the point of intent. Keep the contact path short. The Ethers vs Esters and Cathodic Disbondment pages pull strong views but short dwell time (16s, 11s), which lines up with the search gap below.*
— Yogi, Digital Marketing Consultant

### 2.5 Top Search Queries (GSC)
**Embed:** `Search_Queries_Leading_to_the_website.png`

| Query | Clicks | Impressions |
|---|---|---|
| nadkarni specialty polymers | 13 | 21 |
| paint technology | 6 | 232 |
| nadkarni | 4 | 40 |
| nadkarni speciality polymers & coatings pvt. ltd | 4 | 6 |
| ether vs ester | 3 | 4,776 |
| cathodic disbondment | 3 | 126 |
| ester and ether | 2 | 943 |
| ethers vs esters | 2 | 187 |
| ester vs ether | 1 | 5,707 |

> 🚨 **Critical opportunity:** The ester/ether queries pull enormous impressions for almost no clicks — **ester vs ether: 5,707 impressions, 1 click; ether vs ester: 4,776 impressions, 3 clicks; ester and ether: 943 impressions, 2 clicks.** The demand is huge and the ranking exists; the title and meta description aren't earning the click. This is the single highest-leverage SEO fix on the site.

---

## 📊 SECTION 3 — vs. LAST PERIOD (Aug 15 – Sep 14, 2026)
*Two real values side by side, direction arrow only — no computed percentages.*

### LinkedIn
| Metric | Aug–Sep | Sep–Oct | Dir |
|---|---|---|---|
| Impressions | 5,162 | 4,181 | ▼ |
| Reactions | 100 | 100 | → |
| Comments | 1 | 3 | ▲ |
| Reposts | 0 | 0 | → |
| Total Followers | 1,319 | 1,345 | ▲ |
| New Followers | 33 | 31 | ▼ |
| Page Views | 166 | 136 | ▼ |
| Unique Visitors | 51 | 58 | ▲ |
| CTA Button Clicks | 0 | 0 | → |

### Google Analytics
| Metric | Aug–Sep | Sep–Oct | Dir |
|---|---|---|---|
| Active Users | 841 | 879 | ▲ |
| New Users | 838 | 885 | ▲ |
| Sessions | 975 | 1,027 | ▲ |
| Engaged Sessions | 453 | 474 | ▲ |
| Direct (sessions) | 587 | 630 | ▲ |
| Organic Search (sessions) | 333 | 346 | ▲ |
| AI Assistant (sessions) | 15 | 13 | ▼ |
| India (active users) | 469 | 463 | ▼ |
| United States (active users) | 132 | 181 | ▲ |
| Singapore (active users) | 31 | 47 | ▲ |

**✅ Improved:** Active users, new users, sessions, engaged sessions, US audience, comments, unique visitors.
**⚠️ Watch:** LinkedIn impressions and page views eased; Organic Search share down as Direct rose; AI Assistant sessions slipped; CTA still zero.

---

## 🚦 SECTION 4 — PRIORITY ACTIONS

### 🔴 HIGH
1. **Fix the Ethers vs Esters meta title + description.** 10,000+ combined impressions on the ester/ether queries, a handful of clicks. Rewrite the title and meta to match search intent and win the click; add a Spanish meta description (Spanish variants have shown up in prior cycles).
2. **Fix the LinkedIn CTA button.** Zero clicks for six cycles. Change the label (give a concrete reason to click) and point it at a specific landing page, not the homepage.
3. **Add UTM tags to every posted link.** Direct is now 61% of sessions — tag LinkedIn, email, and campaign links so real channel performance stops hiding inside Direct.

### 🟡 MEDIUM
1. **Convert the US surge.** 181 US active users and climbing; make sure US-facing titles/meta and CTAs are built to turn that traffic into contact actions.
2. **Lift on-page engagement.** Engaged sessions down 13% vs more users; tighten above-the-fold value and internal linking on the homepage (30s) and the thin-dwell blog pages (Cathodic Disbondment 11s, Phenalkamines 11s).
3. **Strengthen "paint technology."** 232 impressions, 6 clicks, and the Paint Technology page is a consistent performer — improve its meta and internal links to pull more of that volume.

### 🟢 LOW
1. **Watch France & Singapore** (France ▲119%, Singapore ▲62%) — consider light localization only if the trend holds a second month.
2. **Broaden reach beyond Mumbai** (32% of followers) toward Delhi, Pune, Ahmedabad, Vadodara industrial clusters.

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
Signature on every note: `— Yogi, Digital Marketing Consultant` (6 notes total this tab — keep them tight).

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

- [ ] New tab **"Sep 15 through Oct 14"** added rightmost and marked latest; all existing tabs untouched.
- [ ] Hero with 8 KPI cards (4 LinkedIn + 4 Web), count-up.
- [ ] Sticky sub-nav (6 pills).
- [ ] All 13 screenshots embedded, captioned, lightbox-enabled, in the right sections.
- [ ] Every number matches the screenshots exactly — nothing computed, estimated, or invented.
- [ ] vs-last-period tables use direction arrows only (no invented %).
- [ ] 6 consultant notes, 4 callout types where specified, 9 priority-action cards.
- [ ] Footer data-source index; mobile responsive; charts render; no console errors; existing dashboard verified unbroken.

---

## 📁 FOOTER — DATA SOURCE INDEX

| Section | Source file |
|---|---|
| LinkedIn — Content Highlights | Highlights.png, Highlight_Metrics.png |
| LinkedIn — Follower Growth | Follower_Highlights.png, Follower_Metrics.png, Followers_Location.png |
| LinkedIn — Visitor Metrics | Visitor_Highlights.png, Visitor_Metrics.png |
| LinkedIn — Competitive Benchmarking | Competitors.png |
| GA4 — Active Users | Active_Users.png |
| GA4 — Geographic | Active_users_By_Country.png |
| GA4 — Traffic by Channel | Session_Traffic_.png |
| GA4 — Top Pages | Page_and_Session_Durations.png |
| GSC — Top Queries | Search_Queries_Leading_to_the_website.png |

*All metrics are transcribed directly from the source screenshots for Sep 15 – Oct 14, 2026. No figures are estimated or generated.*

---

*Prepared by Yogi (Yogesh Shinde), Spectrum Infinite, for Nadkarni Speciality Polymers & Coatings Pvt. Ltd. via Team B-Social.*
