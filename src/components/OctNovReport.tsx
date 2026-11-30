import { type ReactNode, useEffect, useRef, useState } from 'react';

type Direction = 'up' | 'down' | 'neutral';
type Tone = 'teal' | 'green' | 'amber' | 'red';
type TableRow = Record<string, string | number>;
type BarItem = { label: string; value: string; share: string };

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
  const badge = change === '0%' ? change : change ? `${arrow} ${change}` : null;
  return <div style={{ background: '#fff', border: '1px solid #D7E1EA', borderTop: `4px solid ${accent}`, borderRadius: 12, padding: '1.2rem 1rem', boxShadow: '0 2px 8px rgba(0,0,0,.05)' }}>
    <div style={{ fontSize: '1.85rem', fontWeight: 800, color: palette.navy, lineHeight: 1.1 }}><Counter value={value} /></div>
    <div style={{ color: palette.sub, fontSize: '.82rem', marginTop: '.4rem' }}>{label}</div>
    {badge && <div style={{ color, fontWeight: 700, fontSize: '.78rem', marginTop: '.45rem' }}>{badge}</div>}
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
    {open && <div style={{ color: '#333', fontStyle: 'italic', fontSize: '.9rem', lineHeight: 1.7 }}>{children}<span style={{ display: 'block', marginTop: '.6rem', color: palette.navy, fontWeight: 700, fontStyle: 'normal', fontSize: '.78rem' }}>— Yogi, Team B-Social</span></div>}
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

function BarList({ items, title }: { items: BarItem[]; title: string }) {
  return <div style={{ background: '#F8FAFC', border: '1px solid #D7E1EA', borderRadius: 10, padding: '1rem', margin: '1.25rem 0' }}>
    <div style={{ color: palette.navy, fontSize: '.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '.9rem' }}>{title}</div>
    {items.map((item) => <div key={item.label} style={{ marginBottom: '.8rem' }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', color: palette.sub, fontSize: '.78rem', marginBottom: '.3rem' }}><span>{item.label}</span><strong style={{ color: palette.text }}>{item.value} · {item.share}</strong></div><div style={{ height: 9, background: '#DDE7EF', borderRadius: 999, overflow: 'hidden' }}><div style={{ height: '100%', width: item.share, background: `linear-gradient(90deg, ${palette.teal}, ${palette.navy})`, borderRadius: 999 }} /></div></div>)}
  </div>;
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
  { Company: 'Atul Ltd', Followers: '151,644', 'New Followers': '1.5K ▲2.8%', Posts: '18 ▲28.6%', Comments: '17 ▼66%', Reactions: '3.7K ▲3.9%' },
  { Company: 'Prakash Chemicals International', Followers: '33,160', 'New Followers': '330 ▲36.9%', Posts: '10 ▲42.9%', Comments: '9 ▲200%', Reactions: '793 ▲108.1%' },
  { Company: 'Cardolite Corporation', Followers: '6,465', 'New Followers': '65 ▼39.3%', Posts: '2 ▼66.7%', Comments: '1 ▼85.7%', Reactions: '135 ▼56.7%' },
  { Company: 'Admark Polycoats', Followers: '1,774', 'New Followers': '50 ▼5.7%', Posts: '4 ▲300%', Comments: '5 ▲150%', Reactions: '194 ▲1,193.3%' },
  { Company: 'Macro Polymers Pvt. Ltd. – India', Followers: '5,087', 'New Followers': '48 ▼31.4%', Posts: '0 ▼100%', Comments: '0 ▼100%', Reactions: '1 ▼90%' },
  { Company: 'Nadkarni SPC (You)', Followers: '1,345', 'New Followers': '6 ▼80.6%', Posts: '7 ▼30%', Comments: '2 ▼33.3%', Reactions: '70 ▼29.3%' },
];

const countryRows: TableRow[] = [
  { Country: 'India', 'Active Users': 234, Share: '45.97%', 'New Users': 211, 'Engagement Rate': '62.95%' },
  { Country: 'United States', 'Active Users': 99, Share: '19.45%', 'New Users': 98, 'Engagement Rate': '27.93%' },
  { Country: 'Singapore', 'Active Users': 36, Share: '7.07%', 'New Users': 33, 'Engagement Rate': '31.58%' },
  { Country: 'New Zealand', 'Active Users': 33, Share: '6.48%', 'New Users': 33, 'Engagement Rate': '15.15%' },
  { Country: 'China', 'Active Users': 23, Share: '4.52%', 'New Users': 22, 'Engagement Rate': '42.31%' },
  { Country: 'United Kingdom', 'Active Users': 5, Share: '0.98%', 'New Users': 5, 'Engagement Rate': '50%' },
  { Country: 'Canada', 'Active Users': 4, Share: '0.79%', 'New Users': 4, 'Engagement Rate': '80%' },
  { Country: 'Iran', 'Active Users': 4, Share: '0.79%', 'New Users': 4, 'Engagement Rate': '0%' },
  { Country: 'Japan', 'Active Users': 4, Share: '0.79%', 'New Users': 4, 'Engagement Rate': '80%' },
];

const channelRows: TableRow[] = [
  { Channel: 'Direct', Sessions: 335, Share: '48.69%', 'Engaged Sessions': 111, 'Engagement Rate': '33.13%' },
  { Channel: 'Organic Search', Sessions: 315, Share: '45.78%', 'Engaged Sessions': 209, 'Engagement Rate': '66.35%' },
  { Channel: 'Organic Social', Sessions: 14, Share: '2.03%', 'Engaged Sessions': 6, 'Engagement Rate': '42.86%' },
  { Channel: 'Referral', Sessions: 12, Share: '1.74%', 'Engaged Sessions': 5, 'Engagement Rate': '41.67%' },
  { Channel: 'AI Assistant', Sessions: 10, Share: '1.45%', 'Engaged Sessions': 8, 'Engagement Rate': '80%' },
  { Channel: 'Unassigned', Sessions: 2, Share: '0.29%', 'Engaged Sessions': 1, 'Engagement Rate': '50%' },
];

const pageRows: TableRow[] = [
  { '#': 1, Page: 'Manufacturer & Global Supplier of Speciality Resins (Home)', Views: '323 (23.91%)', 'Active Users': 178, 'Avg Engagement Time': '34s' },
  { '#': 2, Page: 'Contact NSPC | Connect with Global Polymer Experts', Views: '121 (8.96%)', 'Active Users': 76, 'Avg Engagement Time': '38s' },
  { '#': 3, Page: 'Ether vs Ester Bonds: Why One Lasts in Coatings', Views: '75 (5.55%)', 'Active Users': 50, 'Avg Engagement Time': '13s' },
  { '#': 4, Page: 'Understanding Cathodic Disbondment in Corrosion Protection', Views: '66 (4.89%)', 'Active Users': 36, 'Avg Engagement Time': '1m 23s' },
  { '#': 5, Page: 'Specialty Polymers & Coatings Products', Views: '59 (4.37%)', 'Active Users': 39, 'Avg Engagement Time': '44s' },
  { '#': 6, Page: 'SIMPLIFIED: Paint Technology 101', Views: '51 (3.77%)', 'Active Users': 39, 'Avg Engagement Time': '20s' },
  { '#': 7, Page: 'About NSPC | Pioneers in CNSL Technology', Views: '34 (2.52%)', 'Active Users': 25, 'Avg Engagement Time': '1m 45s' },
  { '#': 8, Page: 'Pioneering CNSL Technology in Epoxy Manufacturing', Views: '32 (2.37%)', 'Active Users': 22, 'Avg Engagement Time': '56s' },
];

const queryRows: TableRow[] = [
  { Query: 'nadkarni specialty polymers', Clicks: 4, Impressions: 10 },
  { Query: 'paint technology', Clicks: 3, Impressions: 184 },
  { Query: 'cathodic disbondment', Clicks: 3, Impressions: 148 },
  { Query: 'ether vs ester', Clicks: 2, Impressions: '3,124' },
  { Query: 'cathodic disbondment test', Clicks: 2, Impressions: 79 },
  { Query: 'nadkarni', Clicks: 2, Impressions: 60 },
  { Query: 'ester vs ether', Clicks: 1, Impressions: '3,437' },
];

const followerBars: BarItem[] = followerRows.map((row) => ({ label: String(row.Location), value: String(row.Followers), share: String(row.Share) }));
const countryBars: BarItem[] = countryRows.map((row) => ({ label: String(row.Country), value: String(row['Active Users']), share: String(row.Share) }));
const channelBars: BarItem[] = channelRows.map((row) => ({ label: String(row.Channel), value: String(row.Sessions), share: String(row.Share) }));

const comparisonLinkedIn: TableRow[] = [
  { Metric: 'Impressions', 'Sep–Oct': '4,181', 'Oct–Nov': '1,983', Direction: '▼' },
  { Metric: 'Reactions', 'Sep–Oct': 100, 'Oct–Nov': 56, Direction: '▼' },
  { Metric: 'Comments', 'Sep–Oct': 3, 'Oct–Nov': 1, Direction: '▼' },
  { Metric: 'Reposts', 'Sep–Oct': 0, 'Oct–Nov': 0, Direction: '→' },
  { Metric: 'Total Followers', 'Sep–Oct': '1,345', 'Oct–Nov': '1,345', Direction: '→' },
  { Metric: 'New Followers', 'Sep–Oct': 31, 'Oct–Nov': 14, Direction: '▼' },
  { Metric: 'Page Views', 'Sep–Oct': 136, 'Oct–Nov': 92, Direction: '▼' },
  { Metric: 'Unique Visitors', 'Sep–Oct': 58, 'Oct–Nov': 32, Direction: '▼' },
  { Metric: 'CTA Button Clicks', 'Sep–Oct': 0, 'Oct–Nov': 0, Direction: '→' },
];

const comparisonAnalytics: TableRow[] = [
  { Metric: 'Active Users', 'Sep–Oct': 879, 'Oct–Nov': 509, Direction: '▼' },
  { Metric: 'New Users', 'Sep–Oct': 885, 'Oct–Nov': 480, Direction: '▼' },
  { Metric: 'Sessions', 'Sep–Oct': '1,027', 'Oct–Nov': 688, Direction: '▼' },
  { Metric: 'Engaged Sessions', 'Sep–Oct': 474, 'Oct–Nov': 339, Direction: '▼' },
  { Metric: 'Direct (sessions)', 'Sep–Oct': 630, 'Oct–Nov': 335, Direction: '▼' },
  { Metric: 'Organic Search (sessions)', 'Sep–Oct': 346, 'Oct–Nov': 315, Direction: '▼' },
  { Metric: 'AI Assistant (sessions)', 'Sep–Oct': 13, 'Oct–Nov': 10, Direction: '▼' },
  { Metric: 'Referral (sessions)', 'Sep–Oct': 5, 'Oct–Nov': 12, Direction: '▲' },
  { Metric: 'India (active users)', 'Sep–Oct': 463, 'Oct–Nov': 234, Direction: '▼' },
  { Metric: 'United States (active users)', 'Sep–Oct': 181, 'Oct–Nov': 99, Direction: '▼' },
  { Metric: 'New Zealand (active users)', 'Sep–Oct': 22, 'Oct–Nov': 33, Direction: '▲' },
  { Metric: 'China (active users)', 'Sep–Oct': 13, 'Oct–Nov': 23, Direction: '▲' },
];

const actions: Action[] = [
  { priority: 'HIGH', color: palette.red, title: 'Fix the Ethers vs Esters meta title + description', body: 'Rewrite the title and meta to match search intent and win the click; add a Spanish meta description.' },
  { priority: 'HIGH', color: palette.red, title: 'Fix the LinkedIn CTA button', body: 'Zero clicks for seven cycles. Change the label and point it at a specific landing page, not the homepage.' },
  { priority: 'HIGH', color: palette.red, title: 'Rebuild LinkedIn content momentum', body: 'Reach fell 54% across 7 posts while followers stayed flat. Review stronger months and prioritise posts that earn comments.' },
  { priority: 'MEDIUM', color: palette.amber, title: 'Add UTM tags to every posted link', body: 'Direct is still the largest channel. Tag LinkedIn, email, and campaign links so real channel performance stops hiding inside Direct.' },
  { priority: 'MEDIUM', color: palette.amber, title: 'Convert the US audience', body: 'Tune US-facing meta and calls to action so the second-largest market has a clearer next step.' },
  { priority: 'MEDIUM', color: palette.amber, title: 'Diagnose the broad traffic dip', body: 'Both channels fell together this month; confirm whether the cause is seasonal or a content-cadence effect before next cycle.' },
  { priority: 'LOW', color: palette.green, title: 'Watch emerging geographies', body: 'New Zealand and China grew while Japan and the US dipped; monitor for a second month before acting.' },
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

const sourceIndex: string[][] = [
  ['LinkedIn — Content Highlights', 'Highlights.png, Highlight_Metrics copy.png'],
  ['LinkedIn — Follower Growth', 'Follower_Highlights copy.png, Follower_Metrics.png, Followers_Location.png'],
  ['LinkedIn — Visitor Metrics', 'Visitor_Highlights copy 2.png, Visitor_Metrics copy.png'],
  ['LinkedIn — Competitive Benchmarking', 'Competitors.png'],
  ['GA4 — Active Users', 'Active_Users copy 2.png'],
  ['GA4 — Geographic', 'Active_users_By_Country.png'],
  ['GA4 — Traffic by Channel', 'Session_Traffic.png'],
  ['GA4 — Top Pages', 'Page_and_Session_Durations.png'],
  ['GSC — Top Queries', 'Search_Queries_Leading_to_the_website.png'],
];

export default function OctNovReport() {
  return <div style={{ background: '#F5F7F9', color: palette.text, padding: '1.5rem', fontFamily: "'Inter', 'Segoe UI', sans-serif", lineHeight: 1.6 }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <nav aria-label="October–November report sections" style={{ position: 'sticky', top: 78, zIndex: 20, display: 'flex', gap: '.4rem', overflowX: 'auto', padding: '.55rem', marginBottom: '1.25rem', background: '#fff', border: '1px solid #D7E1EA', borderRadius: 999, boxShadow: '0 4px 12px rgba(0,0,0,.08)' }}>
        {[['overview', 'Overview'], ['linkedin', 'LinkedIn'], ['analytics', 'Google Analytics'], ['search', 'Search Console'], ['comparison', 'vs. Last Period'], ['actions', 'Actions']].map(([id, label]) => <a key={id} href={`#oct-${id}`} style={{ whiteSpace: 'nowrap', padding: '.45rem .75rem', borderRadius: 999, background: '#EEF2F7', color: palette.navy, textDecoration: 'none', fontSize: '.76rem', fontWeight: 700 }}>{label}</a>)}
      </nav>

      <div id="oct-overview" style={{ scrollMarginTop: 150 }}>
        <section style={{ background: 'linear-gradient(135deg, #003366, #006B6B)', color: '#fff', borderRadius: 14, padding: '2.2rem 1.5rem 1.5rem', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '.75rem', letterSpacing: '.1em', opacity: .85 }}>NADKARNI SPECIALITY POLYMERS &amp; COATINGS PVT. LTD.</div>
          <h1 style={{ color: '#fff', margin: '1rem 0 .4rem', fontSize: 'clamp(1.8rem, 5vw, 3rem)', lineHeight: 1.15 }}>October 15 – November 14, 2026</h1>
          <div style={{ fontSize: '1rem' }}>October 15 – November 14, 2026</div>
          <div style={{ marginTop: '.75rem', opacity: .9, fontSize: '.86rem' }}>Reporting cycle 8 · Latest</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))', gap: '.65rem', marginTop: '1.5rem' }}>
            <KpiCard value="1,983" label="LinkedIn Impressions" change="54.3%" direction="down" accent={palette.navy} />
            <KpiCard value="56" label="LinkedIn Reactions" change="45.6%" direction="down" accent={palette.navy} />
            <KpiCard value="1,345" label="Total Followers" change={null} direction="neutral" accent={palette.navy} />
            <KpiCard value="92" label="LinkedIn Page Views" change="34.3%" direction="down" accent={palette.navy} />
            <KpiCard value="509" label="Active Users" change="43.4%" direction="down" accent={palette.teal} />
            <KpiCard value="480" label="New Users" change="46.9%" direction="down" accent={palette.teal} />
            <KpiCard value="688" label="Sessions" change={null} direction="neutral" accent={palette.teal} />
            <KpiCard value="339" label="Engaged Sessions" change="31.1%" direction="down" accent={palette.teal} />
          </div>
        </section>
        <Callout tone="teal" title="Overview">A quieter cycle on every front — LinkedIn reach and website traffic both eased off last month's levels — but the structural story holds: the ester/ether search demand is still enormous and still barely converting, the US is still the #2 market, and Direct still outweighs Organic Search.</Callout>
      </div>

      <section id="oct-linkedin" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="1" title="LinkedIn Analytics" id="oct-linkedin-title" />
        <p style={{ color: palette.sub, marginTop: '-.5rem' }}>Data for 10/15/2026 – 11/14/2026</p>
        <SectionCard><h3 style={{ color: palette.navy }}>1.1 — Content Highlights</h3><ReportImage src="/Highlights.png" alt="LinkedIn highlights" caption="Highlights.png" /><ReportImage src="/Highlight_Metrics copy.png" alt="LinkedIn highlight metrics" caption="Highlight_Metrics copy.png" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="1,983" label="Impressions · 100% organic, 0 sponsored" change="54.3%" direction="down" accent={palette.red} /><KpiCard value="56" label="Reactions" change="45.6%" direction="down" accent={palette.red} /><KpiCard value="1" label="Comments" change="66.7%" direction="down" accent={palette.red} /><KpiCard value="0" label="Reposts" change="0%" direction="neutral" accent={palette.amber} /></div><Callout tone="amber" title="Trend">Organic only, choppy with no sustained breakout — early peaks near 170, tapering through the back half.</Callout><Note>Reach halved this month on 7 posts. There was no breakout post to carry the numbers, and the content that went out didn't travel. The fix isn't more posts — it's a sharper hook on the ones we do publish.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.2 — Follower Growth</h3><ReportImage src="/Follower_Highlights copy.png" alt="LinkedIn follower highlights" caption="Follower_Highlights copy.png" /><ReportImage src="/Follower_Metrics.png" alt="LinkedIn follower metrics" caption="Follower_Metrics.png" /><ReportImage src="/Followers_Location.png" alt="LinkedIn follower locations" caption="Followers_Location.png" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="1,345" label="Total Followers" change={null} direction="neutral" accent={palette.green} /><KpiCard value="14" label="New Followers · last 31 days" change="54.8%" direction="down" accent={palette.red} /></div><BarList title="Follower location share" items={followerBars} /><SortableTable headers={['Location', 'Followers', 'Share']} rows={followerRows} highlight={(row) => row.Location === 'Mumbai Metropolitan Region, India'} /><Note>Total followers held flat at 1,345 — 14 joined, roughly the same number drifted off. The core geography is still exactly right (Mumbai, Pune, Ahmedabad, Vadodara, plus Istanbul via Nordmann), so this is an engagement problem, not an audience-fit problem.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.3 — Visitor Metrics</h3><ReportImage src="/Visitor_Highlights copy 2.png" alt="LinkedIn visitor highlights" caption="Visitor_Highlights copy 2.png" /><ReportImage src="/Visitor_Metrics copy.png" alt="LinkedIn visitor metrics" caption="Visitor_Metrics copy.png" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="92" label="Page Views" change="34.3%" direction="down" accent={palette.red} /><KpiCard value="32" label="Unique Visitors" change="45.8%" direction="down" accent={palette.red} /><KpiCard value="0" label="Custom Button Clicks · seventh consecutive cycle" change={null} direction="neutral" accent={palette.red} /></div><Callout tone="red" title="Critical">The LinkedIn page CTA button has now logged zero clicks for seven straight cycles. Label and destination both need to change — this is a one-hour config fix we keep deferring.</Callout></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.4 — Competitive Benchmarking</h3><ReportImage src="/Competitors.png" alt="LinkedIn competitor comparison" caption="Competitors.png" /><SortableTable headers={['Company', 'Followers', 'New Followers', 'Posts', 'Comments', 'Reactions']} rows={competitorRows} highlight={(row) => row.Company === 'Nadkarni SPC (You)'} /><Note>Note the new name in our set — Admark Polycoats — which out-engaged us this window despite one-size-smaller reach. Our whole peer group is active while we're the quietest we've been in months. We need to get back to publishing content that earns comments, not just impressions.</Note></SectionCard>
      </section>

      <section id="oct-analytics" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="2" title="Google Analytics & Search Console" id="oct-analytics-title" /><p style={{ color: palette.sub, marginTop: '-.5rem' }}>GA4 + Google Search Console · Oct 15 – Nov 14, 2026</p>
        <SectionCard><h3 style={{ color: palette.navy }}>2.1 — GA4 Active Users</h3><ReportImage src="/Active_Users copy 2.png" alt="GA4 active users" caption="Active_Users copy 2.png" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="509" label="Active Users" change="43.4%" direction="down" accent={palette.red} /><KpiCard value="1.4K" label="Views" change="29.9%" direction="down" accent={palette.red} /><KpiCard value="480" label="New Users" change="46.9%" direction="down" accent={palette.red} /><KpiCard value="339" label="Engaged Sessions" change="31.1%" direction="down" accent={palette.red} /></div><Callout tone="amber" title="Trend">The daily active-users line is shown against the Plastics &amp; Polymers peer median band in the supplied screenshot.</Callout><Note>The website softened in step with LinkedIn this month — active and new users both down over 40% off the prior cycle. Engaged sessions fell less than total users, so the people who did arrive still engaged; there were simply fewer of them. Worth watching whether this is a one-month dip or the start of a trend.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.2 — Geographic Performance</h3><ReportImage src="/Active_users_By_Country.png" alt="GA4 active users by country" caption="Active_users_By_Country.png" /><SortableTable headers={['Country', 'Active Users', 'Share', 'New Users', 'Engagement Rate']} rows={countryRows} highlight={(row) => row.Country === 'United States'} /><BarList title="Active users by country" items={countryBars} /><Callout tone="teal" title="Insight">The US is firmly the #2 market (99 users) but its engagement rate is the weakest of the top five at 27.93% — traffic arrives, intent doesn't match. India by contrast engages at 62.95%.</Callout><Note>The US gap is the one to act on — nearly 100 users a month and under 28% engaged. That's a content-intent mismatch we can fix with US-facing meta and clearer next steps on landing.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.3 — Traffic by Channel</h3><ReportImage src="/Session_Traffic.png" alt="GA4 sessions by channel" caption="Session_Traffic.png" /><p style={{ color: palette.sub }}>Sessions by Session primary channel group · 688 sessions · 339 engaged · 49.27% engagement rate</p><SortableTable headers={['Channel', 'Sessions', 'Share', 'Engaged Sessions', 'Engagement Rate']} rows={channelRows} highlight={(row) => row.Channel === 'Direct'} /><BarList title="Session share by channel" items={channelBars} /><Callout tone="amber" title="Watch Point">Direct (335) still edges out Organic Search (315) as the largest channel — the same attribution gap as prior cycles. Organic Search remains by far the most engaged channel at 66.35%.</Callout><Note>Direct leading the mix is still a measurement problem, not a real one — untagged LinkedIn, email and AI links landing as Direct. UTM tags on everything we post fix it and would finally show the true weight of each channel.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.4 — Top Pages (GA4)</h3><ReportImage src="/Page_and_Session_Durations.png" alt="GA4 page and session durations" caption="Page_and_Session_Durations.png" /><p style={{ color: palette.sub }}>Totals: 1,351 views · 509 active users · 2.65 views/active user · 1m 06s avg engagement/active user · 4,041 events.</p><SortableTable headers={['#', 'Page', 'Views', 'Active Users', 'Avg Engagement Time']} rows={pageRows} highlight={(row) => row['#'] === 2 || row['#'] === 3} /><Note>Contact NSPC is the #2 page at 38 seconds — people are reaching intent and staying. The Cathodic Disbondment and About pages hold attention longest (1m 23s, 1m 45s). The Ether vs Ester page pulls strong views but only 13 seconds of dwell, which ties straight to the search gap below.</Note></SectionCard>
        <section id="oct-search" style={{ scrollMarginTop: 150 }}><SectionCard><h3 style={{ color: palette.navy }}>2.5 — Top Search Queries (GSC)</h3><ReportImage src="/Search_Queries_Leading_to_the_website.png" alt="Google Search Console top queries" caption="Search_Queries_Leading_to_the_website.png" /><SortableTable headers={['Query', 'Clicks', 'Impressions']} rows={queryRows} highlight={(row) => row.Query === 'ester vs ether' || row.Query === 'ether vs ester'} /><Callout tone="red" title="Critical opportunity">The ester/ether queries are still a mountain of impressions for almost no clicks — ester vs ether: 3,437 impressions, 1 click; ether vs ester: 3,124 impressions, 2 clicks. The ranking exists and the demand is huge; the title and meta description still aren't earning the click. This remains the single highest-leverage SEO fix on the site.</Callout></SectionCard></section>
      </section>

      <section id="oct-comparison" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="3" title="vs. Last Period — Sep 15 to Oct 14, 2026" id="oct-comparison-title" /><SectionCard><h3 style={{ color: palette.navy }}>LinkedIn</h3><SortableTable headers={['Metric', 'Sep–Oct', 'Oct–Nov', 'Direction']} rows={comparisonLinkedIn} /><h3 style={{ color: palette.navy, marginTop: '1.5rem' }}>Google Analytics</h3><SortableTable headers={['Metric', 'Sep–Oct', 'Oct–Nov', 'Direction']} rows={comparisonAnalytics} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1rem' }}><Callout tone="green" title="Held up or improved">Referral sessions increased; New Zealand and China audiences grew; engagement quality on Organic Search stayed strong at 66.35%.</Callout><Callout tone="red" title="Down this cycle">LinkedIn reach, reactions, comments, visitors; website active/new users, sessions, engaged sessions; India and US audiences; CTA still zero.</Callout></div></SectionCard></section>

      <section id="oct-actions" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="4" title="Priority Actions" id="oct-actions-title" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '1rem' }}>{actions.map((action) => <article key={action.title} style={{ background: '#fff', border: '1px solid #D7E1EA', borderLeft: `5px solid ${action.color}`, borderRadius: 10, padding: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}><div style={{ color: action.color, fontSize: '.72rem', fontWeight: 800, letterSpacing: '.08em' }}>{action.priority} PRIORITY</div><h3 style={{ color: palette.navy, fontSize: '1rem', margin: '.45rem 0' }}>{action.title}</h3><p style={{ margin: 0, fontSize: '.86rem', color: palette.sub }}>{action.body}</p></article>)}</div></section>

      <section id="oct-techseo" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="5" title="Technical SEO Tracker" id="oct-techseo-title" /><SectionCard><SortableTable headers={['Item', 'Scope', 'Status']} rows={technicalRows} highlight={(row) => String(row.Status).includes('Priority')} /><p style={{ color: palette.sub, fontSize: '.86rem', marginBottom: 0 }}>Homepage on-page: Title “Manufacturer &amp; Global Supplier of Speciality Resins | NSPC” · H1 “Bio-Based Epoxy Resins &amp; Specialty Polymers Manufacturer in India.”</p></SectionCard></section>

      <footer style={{ marginTop: '2rem', padding: '1.5rem', background: palette.navy, color: '#fff', borderRadius: 12, fontSize: '.78rem' }}><h3 style={{ color: '#fff', fontSize: '1.1rem' }}>Data Source Index</h3><p style={{ opacity: .9 }}>All metrics in this report are transcribed directly from the supplied screenshots for October 15 – November 14, 2026. Images are clickable for expanded viewing.</p><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '.4rem', opacity: .88 }}>{sourceIndex.map(([section, filename]) => <div key={section}><strong style={{ color: '#fff' }}>{section}: </strong>{filename}</div>)}</div></footer>
    </div>
  </div>;
}
