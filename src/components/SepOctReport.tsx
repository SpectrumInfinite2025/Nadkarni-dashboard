import { type ReactNode, useEffect, useRef, useState } from 'react';

type Direction = 'up' | 'down' | 'neutral';
type Tone = 'teal' | 'green' | 'amber' | 'red';
type TableRow = Record<string, string | number>;

type Action = {
  priority: string;
  color: string;
  title: string;
  body: string;
};

const palette = {
  navy: '#003366',
  teal: '#006B6B',
  green: '#1B5E20',
  greenLt: '#E8F5E9',
  amber: '#B8860B',
  amberLt: '#FFF8E1',
  red: '#C62828',
  redLt: '#FFEBEE',
  blueLt: '#E3F2FD',
  grey: '#F5F5F5',
  text: '#212121',
  sub: '#555555',
};

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState('0');
  const numeric = Number(value.replace(/[^0-9.]/g, '')) || 0;
  const decimal = value.includes('.');
  const suffix = value.replace(/^[^0-9]*/, '').replace(/[0-9,.]+/, '');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (time: number) => {
        const progress = Math.min((time - start) / 850, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = numeric * eased;
        setDisplay(`${decimal ? current.toFixed(1) : Math.floor(current).toLocaleString()}${suffix}`);
        if (progress < 1) requestAnimationFrame(tick);
        else setDisplay(value);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [decimal, numeric, suffix, value]);

  return <span ref={ref}>{display}</span>;
}

function KpiCard({ value, label, change, direction, accent }: { value: string; label: string; change: string | null; direction: Direction; accent: string }) {
  const color = direction === 'up' ? palette.green : direction === 'down' ? palette.red : palette.amber;
  const arrow = direction === 'up' ? '▲' : direction === 'down' ? '▼' : '→';
  return <div style={{ background: '#fff', border: '1px solid #D7E1EA', borderTop: `4px solid ${accent}`, borderRadius: 12, padding: '1.2rem 1rem', boxShadow: '0 2px 8px rgba(0,0,0,.05)' }}>
    <div style={{ fontSize: '1.85rem', fontWeight: 800, color: palette.navy, lineHeight: 1.1 }}><Counter value={value} /></div>
    <div style={{ color: palette.sub, fontSize: '.82rem', marginTop: '.4rem' }}>{label}</div>
    {change && <div style={{ color, fontWeight: 700, fontSize: '.78rem', marginTop: '.45rem' }}>{arrow} {change}</div>}
  </div>;
}

function Lightbox({ src, alt, close }: { src: string; alt: string; close: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return <div role="dialog" aria-label="Expanded report image" onClick={close} style={{ position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(0,0,0,.88)', display: 'grid', placeItems: 'center', padding: '1rem', cursor: 'zoom-out' }}>
    <button type="button" aria-label="Close image" onClick={close} style={{ position: 'fixed', right: 22, top: 10, border: 0, background: 'transparent', color: '#fff', fontSize: '2rem', cursor: 'pointer' }}>×</button>
    <img src={src} alt={alt} onClick={(event) => event.stopPropagation()} style={{ maxWidth: '96vw', maxHeight: '92vh', objectFit: 'contain', borderRadius: 8 }} />
  </div>;
}

function ReportImage({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [open, setOpen] = useState(false);
  return <figure style={{ margin: '1.25rem 0' }}>
    <button type="button" onClick={() => setOpen(true)} aria-label={`Expand ${alt}`} style={{ display: 'block', width: '100%', padding: 0, cursor: 'zoom-in', overflow: 'hidden', borderRadius: 10, border: '1px solid #D7E1EA', background: '#fff', boxShadow: '0 3px 12px rgba(0,0,0,.07)' }}>
      <img src={src} alt={alt} style={{ width: '100%', display: 'block' }} />
    </button>
    <figcaption style={{ color: '#777', fontSize: '.78rem', fontStyle: 'italic', textAlign: 'center', marginTop: '.45rem' }}>Source: {caption}</figcaption>
    {open && <Lightbox src={src} alt={alt} close={() => setOpen(false)} />}
  </figure>;
}

function Callout({ tone, title, children }: { tone: Tone; title: string; children: ReactNode }) {
  const style = tone === 'green' ? { border: palette.green, background: palette.greenLt } : tone === 'amber' ? { border: palette.amber, background: palette.amberLt } : tone === 'red' ? { border: palette.red, background: palette.redLt } : { border: palette.teal, background: palette.blueLt };
  return <div style={{ borderLeft: `6px solid ${style.border}`, background: style.background, borderRadius: '0 8px 8px 0', padding: '1rem 1.25rem', margin: '1.25rem 0', color: palette.text, lineHeight: 1.65, fontSize: '.9rem' }}><strong style={{ display: 'block', color: style.border, marginBottom: '.35rem' }}>{title}</strong>{children}</div>;
}

function Note({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return <aside style={{ borderLeft: '12px solid #003366', background: '#EEF2F7', padding: open ? '1rem 1.25rem' : '.65rem 1.25rem', margin: '1.25rem 0', borderRadius: '0 8px 8px 0' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: open ? '.45rem' : 0 }}><strong style={{ color: palette.navy, fontSize: '.72rem', letterSpacing: '.06em', textTransform: 'uppercase' }}>Consultant Note</strong><button type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Collapse consultant note' : 'Expand consultant note'} style={{ border: 0, background: 'transparent', color: palette.navy, fontSize: '1.15rem', cursor: 'pointer' }}>{open ? '−' : '+'}</button></div>
    {open && <div style={{ color: '#333', fontStyle: 'italic', fontSize: '.9rem', lineHeight: 1.7 }}>{children}<span style={{ display: 'block', marginTop: '.6rem', color: palette.navy, fontWeight: 700, fontStyle: 'normal', fontSize: '.78rem' }}>— Yogi, Digital Marketing Consultant</span></div>}
  </aside>;
}

function SortableTable({ headers, rows, highlight }: { headers: string[]; rows: TableRow[]; highlight?: (row: TableRow) => boolean }) {
  const [sort, setSort] = useState<{ column: string; asc: boolean } | null>(null);
  const sortedRows = sort ? [...rows].sort((a, b) => {
    const left = a[sort.column];
    const right = b[sort.column];
    const leftNumber = Number(String(left).replace(/[^0-9.-]/g, ''));
    const rightNumber = Number(String(right).replace(/[^0-9.-]/g, ''));
    const result = Number.isNaN(leftNumber) || Number.isNaN(rightNumber) ? String(left).localeCompare(String(right)) : leftNumber - rightNumber;
    return sort.asc ? result : -result;
  }) : rows;
  const toggle = (column: string) => setSort((current) => current?.column === column ? { column, asc: !current.asc } : { column, asc: true });

  return <div style={{ overflowX: 'auto', margin: '1rem 0' }}><table style={{ width: '100%', minWidth: 680, borderCollapse: 'collapse', fontSize: '.8rem' }}><thead><tr style={{ background: palette.navy, color: '#fff' }}>{headers.map((header) => <th key={header} onClick={() => toggle(header)} style={{ padding: '.7rem .65rem', textAlign: header === headers[0] ? 'left' : 'right', cursor: 'pointer', whiteSpace: 'nowrap' }}>{header} {sort?.column === header ? (sort.asc ? '↑' : '↓') : '↕'}</th>)}</tr></thead><tbody>{sortedRows.map((row, index) => <tr key={index} style={{ background: highlight?.(row) ? '#E0F4F4' : index % 2 ? palette.grey : '#fff' }}>{headers.map((header, column) => <td key={header} style={{ padding: '.65rem', textAlign: column === 0 ? 'left' : 'right', color: highlight?.(row) ? palette.teal : palette.text, fontWeight: highlight?.(row) ? 700 : 400 }}>{row[header]}</td>)}</tr>)}</tbody></table></div>;
}

function TrendChart({ kind }: { kind: 'impressions' | 'followers' | 'visitors' | 'active' }) {
  const chart = {
    impressions: { title: 'Impressions trend · organic only', points: '4,105 10,106 16,101 22,95 28,100 34,98 40,102 46,103 52,100 58,103 64,101 70,90 76,42 82,91 88,96 94,101 100,105', second: '' },
    followers: { title: 'Follower trend · organic vs sponsored', points: '4,105 10,105 16,101 22,98 28,103 34,105 40,105 46,105 52,105 58,105 64,105 70,105 76,98 82,83 88,97 94,105 100,96', second: '' },
    visitors: { title: 'Visitor page views · desktop vs mobile', points: '4,101 10,108 16,93 22,108 28,108 34,102 40,108 46,108 52,105 58,108 64,108 70,104 76,97 82,101 88,104 94,108 100,108', second: '4,99 10,108 16,107 22,108 28,106 34,108 40,108 46,108 52,108 58,106 64,108 70,102 76,108 82,105 88,108 94,105 100,108' },
    active: { title: 'Daily active users · NSPC vs peer median', points: '4,91 10,85 16,88 22,76 28,87 34,75 40,84 46,91 52,83 58,73 64,79 70,89 76,80 82,72 88,79 94,71 100,82', second: '4,84 10,88 16,86 22,81 28,83 34,79 40,86 46,88 52,84 58,80 64,83 70,86 76,82 82,77 88,82 94,79 100,84' },
  }[kind];

  return <div style={{ background: '#F8FAFC', border: '1px solid #D7E1EA', borderRadius: 10, padding: '1rem', margin: '1.25rem 0' }}><div style={{ color: palette.navy, fontSize: '.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em' }}>{chart.title}</div><svg viewBox="0 0 104 120" role="img" aria-label={chart.title} style={{ width: '100%', height: 190, marginTop: '.45rem' }}><path d="M4 108H100 M4 80H100 M4 52H100 M4 24H100" stroke="#D7E1EA" strokeWidth=".8" /><polyline points={chart.points} fill="none" stroke={kind === 'active' ? '#2F80ED' : '#2F80ED'} strokeWidth="2.2" vectorEffect="non-scaling-stroke" /><polyline points={chart.second} fill="none" stroke={kind === 'active' ? palette.teal : '#84A22B'} strokeDasharray="3 2" strokeWidth="1.6" vectorEffect="non-scaling-stroke" /></svg><div style={{ display: 'flex', justifyContent: 'space-between', color: '#777', fontSize: '.72rem' }}><span>Sep 15</span><span>Sep 25</span><span>Oct 5</span><span>Oct 14</span></div></div>;
}

function SectionTitle({ number, title, id }: { number: string; title: string; id: string }) { return <div id={id} style={{ scrollMarginTop: 150 }}><h2 style={{ color: palette.navy, fontSize: '1.55rem', margin: '0 0 1rem' }}>{number} — {title}</h2></div>; }

function SectionCard({ children }: { children: ReactNode }) { return <section style={{ background: '#fff', border: '1px solid #D7E1EA', borderRadius: 12, padding: '1.25rem', marginBottom: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>{children}</section>; }

const followerRows: TableRow[] = [
  { Location: 'Mumbai Metropolitan Region, India', Followers: 431, Share: '32%' },
  { Location: 'Greater Delhi Area, India', Followers: 63, Share: '4.7%' },
  { Location: 'Pune/Pimpri-Chinchwad Area, India', Followers: 62, Share: '4.6%' },
  { Location: 'Greater Ahmedabad Area, India', Followers: 42, Share: '3.1%' },
  { Location: 'Greater Bengaluru Area, India', Followers: 35, Share: '2.6%' },
  { Location: 'Greater Vadodara Area, India', Followers: 31, Share: '2.3%' },
  { Location: 'Greater Chennai Area, India', Followers: 29, Share: '2.2%' },
  { Location: 'Greater Hyderabad Area, India', Followers: 25, Share: '1.9%' },
  { Location: 'Greater Istanbul, Türkiye', Followers: 24, Share: '1.8%' },
  { Location: 'Greater Kolkata Area, India', Followers: 14, Share: '1%' },
];

const competitorRows: TableRow[] = [
  { Company: 'Atul Ltd', Followers: '151,638', 'New Followers': '1.9K ▲12.4%', Posts: '17 ▲21.4%', Comments: '72 ▲5.9%', Reactions: '5K ▲36.6%' },
  { Company: 'Prakash Chemicals International', Followers: '33,159', 'New Followers': '248 ▼18.2%', Posts: '8 ▲33.3%', Comments: '4 0%', Reactions: '477 ▲47.2%' },
  { Company: 'Cardolite Corporation', Followers: '6,465', 'New Followers': '122 ▲15.1%', Posts: '3 ▼25%', Comments: '2 ▼50%', Reactions: '181 ▼10%' },
  { Company: 'Macro Polymers Pvt. Ltd. – India', Followers: '5,087', 'New Followers': '76 ▲100%', Posts: '0 ▼100%', Comments: '0 ▼100%', Reactions: '22 ▼58.5%' },
  { Company: 'Admark Polycoats', Followers: '1,773', 'New Followers': '47 ▲46.9%', Posts: '1 0%', Comments: '0 ▼100%', Reactions: '5 ▼85.3%' },
  { Company: 'Nadkarni SPC (You)', Followers: '1,345', 'New Followers': '31 0%', Posts: '10 ▼9.1%', Comments: '3', Reactions: '100 ▲13.6%' },
];

const countryRows: TableRow[] = [
  { Country: 'India', Users: 463, Trend: '▲ 1.5%' },
  { Country: 'United States', Users: 181, Trend: '▲ 29.3%' },
  { Country: 'Singapore', Users: 47, Trend: '▲ 62.1%' },
  { Country: 'France', Users: 46, Trend: '▲ 119%' },
  { Country: 'New Zealand', Users: 22, Trend: '▲ 22.2%' },
  { Country: 'Japan', Users: 18, Trend: '▼ 69.0%' },
  { Country: 'China', Users: 13, Trend: '▲ 8.3%' },
];

const channelRows: TableRow[] = [
  { Channel: 'Direct', Sessions: 630, Trend: '▲ 6.2%' },
  { Channel: 'Organic Search', Sessions: 346, Trend: '▼ 26.4%' },
  { Channel: 'Organic Social', Sessions: 27, Trend: '▲ 28.6%' },
  { Channel: 'AI Assistant', Sessions: 13, Trend: '▼ 50.0%' },
  { Channel: 'Unassigned', Sessions: 6, Trend: '▲ 200.0%' },
  { Channel: 'Referral', Sessions: 5, Trend: '▲ 150.0%' },
];

const pageRows: TableRow[] = [
  { '#': 1, Page: 'Manufacturer & Global Supplier of Speciality Resins (Home)', Views: '465 (24.99%)', 'Active Users': 335, 'Avg Engagement': '30s' },
  { '#': 2, Page: 'Contact NSPC | Connect with Global Polymer Experts', Views: '126 (6.77%)', 'Active Users': 77, 'Avg Engagement': '25s' },
  { '#': 3, Page: 'Ethers vs. Esters: Bonds That Last!', Views: '115 (6.18%)', 'Active Users': 103, 'Avg Engagement': '16s' },
  { '#': 4, Page: 'Specialty Polymers & Coatings Products', Views: '90 (4.84%)', 'Active Users': 62, 'Avg Engagement': '42s' },
  { '#': 5, Page: 'Understanding Cathodic Disbondment', Views: '78 (4.19%)', 'Active Users': 60, 'Avg Engagement': '11s' },
  { '#': 6, Page: 'Phenalkamines | High-Performance Epoxy Curing Agents', Views: '59 (3.17%)', 'Active Users': 52, 'Avg Engagement': '11s' },
  { '#': 7, Page: 'Types of Epoxy Curing Agents – Part 1', Views: '54 (2.9%)', 'Active Users': 50, 'Avg Engagement': '27s' },
  { '#': 8, Page: 'About NSPC | Pioneers in CNSL Technology', Views: '48 (2.58%)', 'Active Users': 39, 'Avg Engagement': '58s' },
  { '#': 9, Page: 'CURE-O-POXY | Epoxy Curing Agents Supplier', Views: '48 (2.58%)', 'Active Users': 31, 'Avg Engagement': '29s' },
  { '#': 10, Page: 'CURE-O-POXY 8558 | Potable Water Contact Applications', Views: '46 (2.47%)', 'Active Users': 43, 'Avg Engagement': '7s' },
];

const queryRows: TableRow[] = [
  { Query: 'nadkarni specialty polymers', Clicks: 13, Impressions: 21 },
  { Query: 'paint technology', Clicks: 6, Impressions: 232 },
  { Query: 'nadkarni', Clicks: 4, Impressions: 40 },
  { Query: 'nadkarni speciality polymers & coatings pvt. ltd', Clicks: 4, Impressions: 6 },
  { Query: 'ether vs ester', Clicks: 3, Impressions: '4,776' },
  { Query: 'cathodic disbondment', Clicks: 3, Impressions: 126 },
  { Query: 'ester and ether', Clicks: 2, Impressions: 943 },
  { Query: 'ethers vs esters', Clicks: 2, Impressions: 187 },
  { Query: 'ester vs ether', Clicks: 1, Impressions: '5,707' },
];

const comparisonLinkedIn: TableRow[] = [
  { Metric: 'Impressions', 'Aug–Sep': 5162, 'Sep–Oct': 4181, Direction: '▼' },
  { Metric: 'Reactions', 'Aug–Sep': 100, 'Sep–Oct': 100, Direction: '→' },
  { Metric: 'Comments', 'Aug–Sep': 1, 'Sep–Oct': 3, Direction: '▲' },
  { Metric: 'Reposts', 'Aug–Sep': 0, 'Sep–Oct': 0, Direction: '→' },
  { Metric: 'Total Followers', 'Aug–Sep': 1319, 'Sep–Oct': 1345, Direction: '▲' },
  { Metric: 'New Followers', 'Aug–Sep': 33, 'Sep–Oct': 31, Direction: '▼' },
  { Metric: 'Page Views', 'Aug–Sep': 166, 'Sep–Oct': 136, Direction: '▼' },
  { Metric: 'Unique Visitors', 'Aug–Sep': 51, 'Sep–Oct': 58, Direction: '▲' },
  { Metric: 'CTA Button Clicks', 'Aug–Sep': 0, 'Sep–Oct': 0, Direction: '→' },
];

const comparisonAnalytics: TableRow[] = [
  { Metric: 'Active Users', 'Aug–Sep': 841, 'Sep–Oct': 879, Direction: '▲' },
  { Metric: 'New Users', 'Aug–Sep': 838, 'Sep–Oct': 885, Direction: '▲' },
  { Metric: 'Sessions', 'Aug–Sep': 975, 'Sep–Oct': 1027, Direction: '▲' },
  { Metric: 'Engaged Sessions', 'Aug–Sep': 453, 'Sep–Oct': 474, Direction: '▲' },
  { Metric: 'Direct (sessions)', 'Aug–Sep': 587, 'Sep–Oct': 630, Direction: '▲' },
  { Metric: 'Organic Search (sessions)', 'Aug–Sep': 333, 'Sep–Oct': 346, Direction: '▲' },
  { Metric: 'AI Assistant (sessions)', 'Aug–Sep': 15, 'Sep–Oct': 13, Direction: '▼' },
  { Metric: 'India (active users)', 'Aug–Sep': 469, 'Sep–Oct': 463, Direction: '▼' },
  { Metric: 'United States (active users)', 'Aug–Sep': 132, 'Sep–Oct': 181, Direction: '▲' },
  { Metric: 'Singapore (active users)', 'Aug–Sep': 31, 'Sep–Oct': 47, Direction: '▲' },
];

const actions: Action[] = [
  { priority: 'HIGH', color: palette.red, title: 'Fix the Ethers vs Esters meta title + description', body: '10,000+ combined impressions on the ester/ether queries and a handful of clicks. Rewrite the title and meta to match search intent and win the click; add a Spanish meta description.' },
  { priority: 'HIGH', color: palette.red, title: 'Fix the LinkedIn CTA button', body: 'Zero clicks for six cycles. Change the label to give a concrete reason to click and point it at a specific landing page, not the homepage.' },
  { priority: 'HIGH', color: palette.red, title: 'Add UTM tags to every posted link', body: 'Direct is now the largest channel. Tag LinkedIn, email, and campaign links so real channel performance stops hiding inside Direct.' },
  { priority: 'MEDIUM', color: palette.amber, title: 'Convert the US surge', body: '181 US active users and climbing. Make sure US-facing titles, meta, and calls to action turn that traffic into contact actions.' },
  { priority: 'MEDIUM', color: palette.amber, title: 'Lift on-page engagement', body: 'Engaged sessions are down against more users. Tighten above-the-fold value and internal linking on the homepage and thin-dwell blog pages.' },
  { priority: 'MEDIUM', color: palette.amber, title: 'Strengthen “paint technology”', body: '232 impressions and 6 clicks make this a reliable opportunity. Improve its meta and internal links to pull more search volume.' },
  { priority: 'LOW', color: palette.green, title: 'Watch France & Singapore', body: 'France and Singapore are climbing. Consider light localization only if the trend holds for a second month.' },
  { priority: 'LOW', color: palette.green, title: 'Broaden reach beyond Mumbai', body: 'Move more attention toward Delhi, Pune, Ahmedabad, and Vadodara industrial clusters.' },
];

const technicalRows: TableRow[] = [
  { Item: 'Ethers vs Esters meta title/description rewrite', Scope: '1 key page', Status: 'Priority — outstanding' },
  { Item: 'Spanish meta descriptions', Scope: 'Ethers/Esters, Cathodic Disbondment', Status: 'Priority' },
  { Item: 'H1 tags missing', Scope: '45 product pages', Status: 'In Progress' },
  { Item: 'Word count < 300 words', Scope: '54 product pages', Status: 'In Progress' },
  { Item: 'Multiple meta description conflicts', Scope: '74 pages', Status: 'In Progress' },
  { Item: 'Page speed', Scope: 'Site-wide', Status: 'Fixed Jul 2026' },
  { Item: 'Core Web Vitals — Mobile', Scope: '56 URLs', Status: 'Clean Jul 2026' },
  { Item: 'HTTPS', Scope: 'All URLs', Status: 'Secured' },
  { Item: 'llms.txt', Scope: 'Site-wide', Status: 'Implemented' },
  { Item: 'LocalBusiness schema', Scope: 'Homepage', Status: 'Implemented' },
];

const sourceIndex = [
  ['LinkedIn — Content Highlights', 'Highlights.png, Highlight_Metrics.png'],
  ['LinkedIn — Follower Growth', 'Follower_Highlights.png, Follower_Metrics.png, Followers_Location.png'],
  ['LinkedIn — Visitor Metrics', 'Visitor_Highlights.png, Visitor_Metrics.png'],
  ['LinkedIn — Competitive Benchmarking', 'Competitors.png'],
  ['GA4 — Active Users', 'Active_Users.png'],
  ['GA4 — Geographic', 'Active_users_By_Country.png'],
  ['GA4 — Traffic by Channel', 'Session_Traffic_.png'],
  ['GA4 — Top Pages', 'Page_and_Session_Durations.png'],
  ['GSC — Top Queries', 'Search_Queries_Leading_to_the_website.png'],
];

export default function SepOctReport() {
  return <div style={{ background: '#F5F7F9', color: palette.text, padding: '1.5rem', fontFamily: "'Inter', 'Segoe UI', sans-serif", lineHeight: 1.6 }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <nav aria-label="Sep–Oct report sections" style={{ position: 'sticky', top: 78, zIndex: 20, display: 'flex', gap: '.4rem', overflowX: 'auto', padding: '.55rem', marginBottom: '1.25rem', background: '#fff', border: '1px solid #D7E1EA', borderRadius: 999, boxShadow: '0 4px 12px rgba(0,0,0,.08)' }}>
        {[['overview', 'Overview'], ['linkedin', 'LinkedIn'], ['analytics', 'Google Analytics'], ['search', 'Search Console'], ['comparison', 'vs. Last Period'], ['actions', 'Actions']].map(([id, label]) => <a key={id} href={`#sep-${id}`} style={{ whiteSpace: 'nowrap', padding: '.45rem .75rem', borderRadius: 999, background: '#EEF2F7', color: palette.navy, textDecoration: 'none', fontSize: '.76rem', fontWeight: 700 }}>{label}</a>)}
      </nav>

      <div id="sep-overview" style={{ scrollMarginTop: 150 }}>
        <section style={{ background: 'linear-gradient(135deg, #003366, #006B6B)', color: '#fff', borderRadius: 14, padding: '2.2rem 1.5rem 1.5rem', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '.75rem', letterSpacing: '.1em', opacity: .85 }}>NADKARNI SPECIALITY POLYMERS &amp; COATINGS PVT. LTD.</div>
          <h1 style={{ color: '#fff', margin: '1rem 0 .4rem', fontSize: 'clamp(1.8rem, 5vw, 3rem)', lineHeight: 1.15 }}>September 15 – October 14, 2026</h1>
          <div style={{ fontSize: '1rem' }}>September 15 – October 14, 2026</div>
          <div style={{ marginTop: '.75rem', opacity: .9, fontSize: '.86rem' }}>Reporting cycle 7 · Latest</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))', gap: '.65rem', marginTop: '1.5rem' }}>
            <KpiCard value="4,181" label="LinkedIn Impressions" change="17.7%" direction="down" accent={palette.navy} />
            <KpiCard value="100" label="LinkedIn Reactions" change="13.6%" direction="up" accent={palette.navy} />
            <KpiCard value="1,345" label="Total Followers" change={null} direction="neutral" accent={palette.navy} />
            <KpiCard value="136" label="LinkedIn Page Views" change="18.1%" direction="down" accent={palette.navy} />
            <KpiCard value="879" label="Active Users" change="5.5%" direction="up" accent={palette.teal} />
            <KpiCard value="885" label="New Users" change="7.3%" direction="up" accent={palette.teal} />
            <KpiCard value="1,027" label="Sessions" change={null} direction="neutral" accent={palette.teal} />
            <KpiCard value="474" label="Engaged Sessions" change="13.0%" direction="down" accent={palette.teal} />
          </div>
        </section>
        <Callout tone="teal" title="Overview">The website held steady at its strongest level of the year — active and new users both up — while LinkedIn reach eased off and the search-impression-to-click gap on the ester/ether content became the clearest opportunity on the board.</Callout>
      </div>

      <section id="sep-linkedin" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="1" title="LinkedIn Analytics" id="sep-linkedin-title" />
        <p style={{ color: palette.sub, marginTop: '-.5rem' }}>Data for 9/15/2026 – 10/14/2026</p>
        <SectionCard><h3 style={{ color: palette.navy }}>1.1 — Content Highlights</h3><ReportImage src="/images/analytics/Highlights.png" alt="LinkedIn highlights" caption="Highlights.png" /><ReportImage src="/images/analytics/Highlight_Metrics.png" alt="LinkedIn highlight metrics" caption="Highlight_Metrics.png" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="4,181" label="Impressions · 100% organic, 0 sponsored" change="17.7%" direction="down" accent={palette.red} /><KpiCard value="100" label="Reactions" change="13.6%" direction="up" accent={palette.green} /><KpiCard value="3" label="Comments" change="0%" direction="neutral" accent={palette.amber} /><KpiCard value="0" label="Reposts" change="0%" direction="neutral" accent={palette.amber} /></div><TrendChart kind="impressions" /><Note>Reach dipped but engagement quality held — reactions steady at 100 and comments up to 3 off 10 posts. The Sep 30 spike is the post to study and repeat; the rest of the month sat flat. Cadence is fine; it's the hook that decides whether a post travels.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.2 — Follower Growth</h3><ReportImage src="/images/analytics/Follower_Highlights.png" alt="LinkedIn follower highlights" caption="Follower_Highlights.png" /><ReportImage src="/images/analytics/Follower_Metrics.png" alt="LinkedIn follower metrics" caption="Follower_Metrics.png" /><ReportImage src="/images/analytics/Followers_Location.png" alt="LinkedIn follower locations" caption="Followers_Location.png" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="1,345" label="Total Followers" change={null} direction="neutral" accent={palette.green} /><KpiCard value="31" label="New Followers · last 30 days" change="0%" direction="neutral" accent={palette.green} /></div><TrendChart kind="followers" /><SortableTable headers={['Location', 'Followers', 'Share']} rows={followerRows} highlight={(row) => row.Location === 'Mumbai Metropolitan Region, India'} /><Note>The audience we're keeping is the right one — Mumbai, Pune, Ahmedabad, Vadodara are our core coatings belts, and Istanbul holding a top-ten spot tracks with the Nordmann relationship.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.3 — Visitor Metrics</h3><ReportImage src="/images/analytics/Visitor_Highlights.png" alt="LinkedIn visitor highlights" caption="Visitor_Highlights.png" /><ReportImage src="/images/analytics/Visitor_Metrics.png" alt="LinkedIn visitor metrics" caption="Visitor_Metrics.png" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="136" label="Page Views" change="18.1%" direction="down" accent={palette.red} /><KpiCard value="58" label="Unique Visitors" change="13.7%" direction="up" accent={palette.green} /><KpiCard value="0" label="Custom Button Clicks · sixth consecutive cycle" change={null} direction="neutral" accent={palette.red} /></div><TrendChart kind="visitors" /><Callout tone="red" title="Critical">The LinkedIn page CTA button has logged zero clicks for six straight cycles. Label and destination both need to change — a generic button pointed at the homepage gives no reason to click.</Callout></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.4 — Competitive Benchmarking</h3><ReportImage src="/images/analytics/Competitors.png" alt="LinkedIn competitor comparison" caption="Competitors.png" /><SortableTable headers={['Company', 'Followers', 'New Followers', 'Posts', 'Comments', 'Reactions']} rows={competitorRows} highlight={(row) => row.Company === 'Nadkarni SPC (You)'} /><Note>We out-post every direct peer — 10 posts vs Cardolite's 3 and Admark's 1 — and we lead our size bracket on reactions. Admark Polycoats is new in this set and worth watching, but on effort we're ahead; the gap is pull, not output.</Note></SectionCard>
      </section>

      <section id="sep-analytics" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="2" title="Google Analytics & Search Console" id="sep-analytics-title" /><p style={{ color: palette.sub, marginTop: '-.5rem' }}>GA4 + Google Search Console · Sep 15 – Oct 14, 2026</p>
        <SectionCard><h3 style={{ color: palette.navy }}>2.1 — GA4 Active Users</h3><ReportImage src="/images/analytics/Active_Users.png" alt="GA4 active users" caption="Active_Users.png" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="879" label="Active Users" change="5.5%" direction="up" accent={palette.green} /><KpiCard value="1.9K" label="Views" change="5.1%" direction="down" accent={palette.red} /><KpiCard value="885" label="New Users" change="7.3%" direction="up" accent={palette.green} /><KpiCard value="474" label="Engaged Sessions" change="13.0%" direction="down" accent={palette.red} /></div><TrendChart kind="active" /><Note>Active and new users up again — the site is the steady engine this cycle. The one yellow flag is engaged sessions down 13% against more users, so people are arriving but not going as deep. That's an on-page job, not a traffic job.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.2 — Geographic Performance</h3><ReportImage src="/images/analytics/Active_users_By_Country.png" alt="GA4 active users by country" caption="Active_users_By_Country.png" /><SortableTable headers={['Country', 'Active Users', 'Badge']} rows={countryRows} highlight={(row) => row.Country === 'United States'} /><Callout tone="green" title="Win">The US grew to 181 active users and is now a clear second market; France and Singapore are climbing fast.</Callout></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.3 — Traffic by Channel</h3><ReportImage src="/images/analytics/Session_Traffic_.png" alt="GA4 sessions by channel" caption="Session_Traffic_.png" /><SortableTable headers={['Channel', 'Sessions', 'Badge']} rows={channelRows} highlight={(row) => row.Channel === 'Direct'} /><Callout tone="amber" title="Watch Point">Direct (630) is now the largest channel and Organic Search slipped to 346. A Direct share this high usually means lost attribution — untagged links from LinkedIn, email, and AI referrals landing as “Direct.” UTM tags fix most of it.</Callout><Note>Direct leading the mix isn't a win, it's a measurement gap. Every link we post needs UTM tags so LinkedIn and AI traffic stop hiding inside Direct — right now we can't prove the channels that are actually working.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.4 — Top Pages (GA4)</h3><ReportImage src="/images/analytics/Page_and_Session_Durations.png" alt="GA4 page and session durations" caption="Page_and_Session_Durations.png" /><p style={{ color: palette.sub }}>Totals: 1,861 views · 879 active users · 2.12 views/active user · 46s average engagement/active user · 5,471 events.</p><SortableTable headers={['#', 'Page', 'Views', 'Active Users', 'Avg Engagement']} rows={pageRows} highlight={(row) => row['#'] === 2 || row['#'] === 3} /><Note>Contact NSPC is the #2 page — people are reaching the point of intent. Keep the contact path short. The Ethers vs Esters and Cathodic Disbondment pages pull strong views but short dwell time (16s, 11s), which lines up with the search gap below.</Note></SectionCard>
        <section id="sep-search" style={{ scrollMarginTop: 150 }}><SectionCard><h3 style={{ color: palette.navy }}>2.5 — Top Search Queries (GSC)</h3><ReportImage src="/images/analytics/Search_Queries_Leading_to_the_website.png" alt="Google Search Console top queries" caption="Search_Queries_Leading_to_the_website.png" /><SortableTable headers={['Query', 'Clicks', 'Impressions']} rows={queryRows} highlight={(row) => row.Query === 'ester vs ether' || row.Query === 'ether vs ester'} /><Callout tone="red" title="Critical opportunity">The ester/ether queries pull enormous impressions for almost no clicks — ester vs ether: 5,707 impressions, 1 click; ether vs ester: 4,776 impressions, 3 clicks; ester and ether: 943 impressions, 2 clicks. The demand is huge and the ranking exists; the title and meta description aren't earning the click. This is the single highest-leverage SEO fix on the site.</Callout></SectionCard></section>
      </section>

      <section id="sep-comparison" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="3" title="vs. Last Period — Aug 15 to Sep 14, 2026" id="sep-comparison-title" /><SectionCard><h3 style={{ color: palette.navy }}>LinkedIn</h3><SortableTable headers={['Metric', 'Aug–Sep', 'Sep–Oct', 'Direction']} rows={comparisonLinkedIn} highlight={(row) => row.Direction === '▲'} /><h3 style={{ color: palette.navy, marginTop: '1.5rem' }}>Google Analytics</h3><SortableTable headers={['Metric', 'Aug–Sep', 'Sep–Oct', 'Direction']} rows={comparisonAnalytics} highlight={(row) => row.Direction === '▲'} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1rem' }}><Callout tone="green" title="Improved">Active users, new users, sessions, engaged sessions, US audience, comments, and unique visitors.</Callout><Callout tone="amber" title="Watch">LinkedIn impressions and page views eased; Organic Search share down as Direct rose; AI Assistant sessions slipped; CTA still zero.</Callout></div></SectionCard></section>

      <section id="sep-actions" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="4" title="Priority Actions" id="sep-actions-title" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '1rem' }}>{actions.map((action) => <article key={action.title} style={{ background: '#fff', border: '1px solid #D7E1EA', borderLeft: `5px solid ${action.color}`, borderRadius: 10, padding: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}><div style={{ color: action.color, fontSize: '.72rem', fontWeight: 800, letterSpacing: '.08em' }}>{action.priority} PRIORITY</div><h3 style={{ color: palette.navy, fontSize: '1rem', margin: '.45rem 0' }}>{action.title}</h3><p style={{ margin: 0, fontSize: '.86rem', color: palette.sub }}>{action.body}</p></article>)}</div></section>

      <section id="sep-techseo" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="5" title="Technical SEO Tracker" id="sep-techseo-title" /><SectionCard><SortableTable headers={['Item', 'Scope', 'Status']} rows={technicalRows} highlight={(row) => String(row.Status).includes('Priority')} /><p style={{ color: palette.sub, fontSize: '.86rem', marginBottom: 0 }}>Homepage on-page: Title “Manufacturer &amp; Global Supplier of Speciality Resins | NSPC” · H1 “Bio-Based Epoxy Resins &amp; Specialty Polymers Manufacturer in India.”</p></SectionCard></section>

      <footer style={{ marginTop: '2rem', padding: '1.5rem', background: palette.navy, color: '#fff', borderRadius: 12, fontSize: '.78rem' }}><h3 style={{ color: '#fff', fontSize: '1.1rem' }}>Data Source Index</h3><p style={{ opacity: .9 }}>All metrics in this report are transcribed directly from the supplied screenshots for September 15 – October 14, 2026. Images are clickable for expanded viewing.</p><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '.4rem', opacity: .88 }}>{sourceIndex.map(([section, filename]) => <div key={section}><strong style={{ color: '#fff' }}>{section}: </strong>{filename}</div>)}</div></footer>
    </div>
  </div>;
}
