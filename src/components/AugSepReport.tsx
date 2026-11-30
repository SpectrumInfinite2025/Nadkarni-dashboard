import { ReactNode, useEffect, useRef, useState } from 'react';

type Direction = 'up' | 'down' | 'neutral';
type Tone = 'teal' | 'green' | 'amber' | 'red';
type TableRow = Record<string, string | number>;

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

function KpiCard({ value, label, change, direction, accent }: { value: string; label: string; change: string; direction: Direction; accent: string }) {
  const color = direction === 'up' ? palette.green : direction === 'down' ? palette.red : palette.amber;
  const arrow = direction === 'up' ? '▲' : direction === 'down' ? '▼' : '→';
  return <div style={{ background: '#fff', border: '1px solid #D7E1EA', borderTop: `4px solid ${accent}`, borderRadius: 12, padding: '1.2rem 1rem', boxShadow: '0 2px 8px rgba(0,0,0,.05)' }}>
    <div style={{ fontSize: '1.85rem', fontWeight: 800, color: palette.navy, lineHeight: 1.1 }}><Counter value={value} /></div>
    <div style={{ color: palette.sub, fontSize: '.82rem', marginTop: '.4rem' }}>{label}</div>
    <div style={{ color, fontWeight: 700, fontSize: '.78rem', marginTop: '.45rem' }}>{arrow} {change}</div>
  </div>;
}

function Lightbox({ src, alt, close }: { src: string; alt: string; close: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);
  return <div role="dialog" aria-label="Expanded report image" onClick={close} style={{ position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(0,0,0,.88)', display: 'grid', placeItems: 'center', padding: '1rem', cursor: 'zoom-out' }}>
    <button aria-label="Close image" onClick={close} style={{ position: 'fixed', right: 22, top: 10, border: 0, background: 'transparent', color: '#fff', fontSize: '2rem', cursor: 'pointer' }}>×</button>
    <img src={src} alt={alt} onClick={(event) => event.stopPropagation()} style={{ maxWidth: '96vw', maxHeight: '92vh', objectFit: 'contain', borderRadius: 8 }} />
  </div>;
}

function ReportImage({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [open, setOpen] = useState(false);
  return <figure style={{ margin: '1.25rem 0' }}>
    <div onClick={() => setOpen(true)} style={{ cursor: 'zoom-in', overflow: 'hidden', borderRadius: 10, border: '1px solid #D7E1EA', background: '#fff', boxShadow: '0 3px 12px rgba(0,0,0,.07)' }}>
      <img src={src} alt={alt} style={{ width: '100%', display: 'block' }} />
    </div>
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
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: open ? '.45rem' : 0 }}><strong style={{ color: palette.navy, fontSize: '.72rem', letterSpacing: '.06em', textTransform: 'uppercase' }}>Consultant Note</strong><button onClick={() => setOpen(!open)} aria-label={open ? 'Collapse consultant note' : 'Expand consultant note'} style={{ border: 0, background: 'transparent', color: palette.navy, fontSize: '1.15rem', cursor: 'pointer' }}>{open ? '−' : '+'}</button></div>
    {open && <div style={{ color: '#333', fontStyle: 'italic', fontSize: '.9rem', lineHeight: 1.7 }}>{children}<span style={{ display: 'block', marginTop: '.6rem', color: palette.navy, fontWeight: 700, fontStyle: 'normal', fontSize: '.78rem' }}>— Yogi, Team B-Social</span></div>}
  </aside>;
}

function SortableTable({ headers, rows, highlight }: { headers: string[]; rows: TableRow[]; highlight?: (row: TableRow) => boolean }) {
  const [sort, setSort] = useState<{ column: string; asc: boolean } | null>(null);
  const sortedRows = sort ? [...rows].sort((a, b) => {
    const left = a[sort.column]; const right = b[sort.column];
    const leftNumber = Number(String(left).replace(/[^0-9.-]/g, ''));
    const rightNumber = Number(String(right).replace(/[^0-9.-]/g, ''));
    const result = Number.isNaN(leftNumber) || Number.isNaN(rightNumber) ? String(left).localeCompare(String(right)) : leftNumber - rightNumber;
    return sort.asc ? result : -result;
  }) : rows;
  const toggle = (column: string) => setSort((current) => current?.column === column ? { column, asc: !current.asc } : { column, asc: true });
  return <div style={{ overflowX: 'auto', margin: '1rem 0' }}><table style={{ width: '100%', minWidth: 680, borderCollapse: 'collapse', fontSize: '.8rem' }}><thead><tr style={{ background: palette.navy, color: '#fff' }}>{headers.map((header) => <th key={header} onClick={() => toggle(header)} style={{ padding: '.7rem .65rem', textAlign: header === headers[0] ? 'left' : 'right', cursor: 'pointer', whiteSpace: 'nowrap' }}>{header} {sort?.column === header ? (sort.asc ? '↑' : '↓') : '↕'}</th>)}</tr></thead><tbody>{sortedRows.map((row, index) => <tr key={index} style={{ background: highlight?.(row) ? '#E0F4F4' : index % 2 ? palette.grey : '#fff' }}>{headers.map((header, column) => <td key={header} style={{ padding: '.65rem', textAlign: column === 0 ? 'left' : 'right', color: highlight?.(row) ? palette.teal : palette.text, fontWeight: highlight?.(row) ? 700 : 400 }}>{row[header]}</td>)}</tr>)}</tbody></table></div>;
}

function TrendChart({ kind }: { kind: 'impressions' | 'visitors' | 'active' }) {
  const points = kind === 'impressions' ? '4,106 10,98 16,101 22,95 28,103 34,75 40,101 46,106 52,104 58,107 64,103 70,95 76,73 82,43 88,81 94,93 100,78' : kind === 'visitors' ? '4,108 10,101 16,106 22,97 28,103 34,66 40,102 46,108 52,91 58,105 64,101 70,99 76,106 82,96 88,91 94,104 100,100' : '4,91 10,76 16,82 22,69 28,75 34,61 40,69 46,56 52,72 58,62 64,66 70,52 76,61 82,48 88,59 94,52 100,47';
  const title = kind === 'impressions' ? 'Impressions trend · organic only' : kind === 'visitors' ? 'Visitor page views · desktop vs mobile' : 'Daily active users · NSPC vs peer median';
  return <div style={{ background: '#F8FAFC', border: '1px solid #D7E1EA', borderRadius: 10, padding: '1rem', margin: '1.25rem 0' }}><div style={{ color: palette.navy, fontSize: '.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em' }}>{title}</div><svg viewBox="0 0 104 120" role="img" aria-label={title} style={{ width: '100%', height: 190, marginTop: '.45rem' }}><path d="M4 108H100 M4 80H100 M4 52H100 M4 24H100" stroke="#D7E1EA" strokeWidth=".8" /><polyline points={points} fill="none" stroke={kind === 'active' ? palette.teal : '#2F80ED'} strokeWidth="2.2" vectorEffect="non-scaling-stroke" /><polyline points={kind === 'visitors' ? '4,101 10,99 16,104 22,96 28,100 34,91 40,99 46,99 52,100 58,93 64,101 70,92 76,99 82,91 88,98 94,96 100,99' : kind === 'active' ? '4,94 10,87 16,92 22,84 28,88 34,78 40,84 46,80 52,86 58,74 64,79 70,70 76,76 82,66 88,73 94,64 100,69' : ''} fill="none" stroke={kind === 'active' ? '#759E2E' : '#84A22B'} strokeDasharray="3 2" strokeWidth="1.4" vectorEffect="non-scaling-stroke" /></svg><div style={{ display: 'flex', justifyContent: 'space-between', color: '#777', fontSize: '.72rem' }}><span>Aug 15</span><span>Aug 25</span><span>Sep 4</span><span>Sep 14</span></div></div>;
}

function SectionTitle({ number, title, id }: { number: string; title: string; id: string }) { return <div id={id} style={{ scrollMarginTop: 160 }}><h2 style={{ color: palette.navy, fontSize: '1.55rem', margin: '0 0 1rem' }}>{number} — {title}</h2></div>; }

function Hero() {
  const cards = [
    ['5,162', 'LinkedIn Impressions', '79.1%', 'down', palette.navy], ['100', 'Reactions', '77.2%', 'down', palette.navy], ['1,319', 'Total Followers', '+38 (33 new)', 'up', palette.navy], ['166', 'Page Views', '37.4%', 'down', palette.navy],
    ['841', 'Active Users', '47.0%', 'up', palette.teal], ['838', 'New Users', '48.3%', 'up', palette.teal], ['975', 'Sessions', '~19%', 'up', palette.teal], ['46.46%', 'Engagement Rate', 'period total', 'neutral', palette.teal],
  ] as const;
  return <><section style={{ background: 'linear-gradient(135deg, #003366, #006B6B)', color: '#fff', borderRadius: 14, padding: '2.2rem 1.5rem 1.5rem', marginBottom: '1.5rem' }}><div style={{ fontSize: '.75rem', letterSpacing: '.1em', opacity: .85 }}>NADKARNI SPECIALITY POLYMERS &amp; COATINGS PVT. LTD.</div><h1 style={{ color: '#fff', margin: '1rem 0 .4rem', fontSize: 'clamp(1.8rem, 5vw, 3rem)', lineHeight: 1.15 }}>Aug 15 through Sep 14 · 2026</h1><div style={{ fontSize: '1rem' }}>August 15 – September 14, 2026</div><div style={{ marginTop: '.75rem', opacity: .9, fontSize: '.86rem' }}>Reporting cycle 6 · Prepared by Yogi, Team B-Social</div><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))', gap: '.65rem', marginTop: '1.5rem' }}>{cards.map(([value, label, change, direction, accent]) => <div key={label} style={{ background: 'rgba(255,255,255,.96)', borderTop: `3px solid ${accent}`, borderRadius: 9, padding: '.85rem .7rem', color: palette.text }}><div style={{ color: palette.navy, fontSize: '1.35rem', fontWeight: 800 }}><Counter value={value} /></div><div style={{ fontSize: '.7rem', color: palette.sub, lineHeight: 1.3, marginTop: '.25rem' }}>{label}</div><div style={{ color: direction === 'up' ? palette.green : direction === 'down' ? palette.red : palette.amber, fontSize: '.7rem', fontWeight: 700, marginTop: '.3rem' }}>{direction === 'up' ? '▲' : direction === 'down' ? '▼' : '→'} {change}</div></div>)}</div></section><Callout tone="teal" title="Overview">This cycle splits in two directions. The website had its strongest month of the year — active users up 47%, new users up 48%, driven by India (+31%) and a doubling of the US audience (+97%). LinkedIn, by contrast, cooled sharply off last cycle's viral peak: impressions fell 79% and engagement followed. Both stories are real and both belong in this report.</Callout></>;
}

const source = {
  highlights: 'Highlights_screenshot.png', metrics: 'Highlight_Metrics.png', followerHighlights: 'Follower_Highlights.png', followerDemographics: 'Follower_Demographics copy.png', visitorHighlights: 'Visitor_Highlights.png', visitorMetrics: 'Visitor_Metrics.png', competitorHighlights: 'Competitor_Highlights copy 3.png', competitorComparison: 'Competitor_Comparison.png', activeUsers: 'Active_users_during_the_period.png', countries: 'Active_users_by_Country.png', channels: 'Traffic_Acquisition_by_Source.png', manualSources: 'Source_Traffic_Breakdown.png', branded: 'Branded_Vs_Non_Branded.png', imageSearch: 'Image_Generating_Traffic.png', queries: 'Queries_leading_to_our_site.png', pages: 'Content_Performance.png',
};

const followerRows: TableRow[] = [
  { Location: 'Mumbai Metropolitan Region, India', Followers: 420, Share: '31.8%' }, { Location: 'Greater Delhi Area, India', Followers: 62, Share: '4.7%' }, { Location: 'Pune/Pimpri-Chinchwad Area, India', Followers: 61, Share: '4.6%' }, { Location: 'Greater Ahmedabad Area, India', Followers: 40, Share: '3.0%' }, { Location: 'Greater Bengaluru Area, India', Followers: 35, Share: '2.7%' }, { Location: 'Greater Vadodara Area, India', Followers: 29, Share: '2.2%' }, { Location: 'Greater Chennai Area, India', Followers: 29, Share: '2.2%' }, { Location: 'Greater Hyderabad Area, India', Followers: 25, Share: '1.9%' }, { Location: 'Greater Istanbul, Türkiye', Followers: 24, Share: '1.8%' }, { Location: 'Greater Kolkata Area, India', Followers: 13, Share: '< 1%' },
];

const competitorRows: TableRow[] = [
  { Company: 'Atul Ltd', Followers: '149,170', 'New Followers': '1.8K ▼16.9%', Posts: '15 ▼11.8%', Comments: '70 ▲18.6%', Reactions: '4.2K ▼36.3%' }, { Company: 'Prakash Chemicals International', Followers: '32,666', 'New Followers': '311 ▼19.2%', Posts: '7 ▼46.2%', Comments: '4 ▼71.4%', Reactions: '373 ▼62.7%' }, { Company: 'Cardolite Corporation', Followers: '6,314', 'New Followers': '108 ▼39%', Posts: '4 ▼42.9%', Comments: '4 ▼50%', Reactions: '223 ▼39.9%' }, { Company: 'Macro Polymers Pvt. Ltd. – India', Followers: '4,984', 'New Followers': '40 ▼14.9%', Posts: 1, Comments: 1, Reactions: '53 ▲1,666.7%' }, { Company: 'Nadkarni SPC (You)', Followers: '1,323', 'New Followers': '33 ▼77.2%', Posts: '12 →0%', Comments: '1 ▼95.5%', Reactions: '100 ▼77.2%' },
];

const countryRows: TableRow[] = [
  { Country: 'India', Users: 469, Trend: '▲ 31.4%' }, { Country: 'United States', Users: 132, Trend: '▲ 97.0%' }, { Country: 'Japan', Users: 57, Trend: '▲ ~714%' }, { Country: 'Singapore', Users: 31, Trend: '▲ 14.8%' }, { Country: 'France', Users: 21, Trend: '▲ ~425%' }, { Country: 'New Zealand', Users: 19, Trend: '▲ ~1,800%' }, { Country: 'China', Users: 11, Trend: '▲ 83.3%' },
];

const channelRows: TableRow[] = [
  { Channel: 'Direct', Sessions: 587, Share: '60.21%', Engaged: 233, Rate: '39.69%', Time: '17s' }, { Channel: 'Organic Search', Sessions: 333, Share: '34.15%', Engaged: 197, Rate: '59.16%', Time: '1m 21s' }, { Channel: 'Organic Social', Sessions: 27, Share: '2.77%', Engaged: 13, Rate: '48.15%', Time: '43s' }, { Channel: 'AI Assistant', Sessions: 15, Share: '1.54%', Engaged: 6, Rate: '40.00%', Time: '1m 19s' }, { Channel: 'Unassigned', Sessions: 6, Share: '0.62%', Engaged: 0, Rate: '0%', Time: '56s' }, { Channel: 'Referral', Sessions: 5, Share: '0.51%', Engaged: 3, Rate: '60.00%', Time: '38s' },
];

const queryRows: TableRow[] = [
  { Query: 'nadkarni specialty polymers', Clicks: 13, Trend: '▼ 43%' }, { Query: 'ether vs ester', Clicks: 9, Trend: '▲ 125%' }, { Query: 'paint technology', Clicks: 8, Trend: '▲ 33%' }, { Query: 'nadkarni', Clicks: 6, Trend: '▲ 50%' }, { Query: 'ester and ether', Clicks: 6, Trend: '▲ 20%' },
];

const pageRows: TableRow[] = [
  { Page: 'Homepage — Manufacturer & Global Supplier of Speciality Resins', URL: 'nadkarnispc.com/', Clicks: 63, Trend: '▼ 28%' }, { Page: 'Ethers vs. Esters: Bonds That Last!', URL: '/ethers-vs-esters-bonds-that-last/', Clicks: 26, Trend: '▲ 30%' }, { Page: 'SIMPLIFIED: Paint Technology 101', URL: '/simplified-paint-technology-101/', Clicks: 24, Trend: '▼ 17%' }, { Page: 'Specialty Polymers & Coatings Products', URL: '/products/', Clicks: 13, Trend: '▲ 8%' }, { Page: 'Understanding Cathodic Disbondment', URL: '/understanding-cathodic-disbondment-a-comprehensive-exploration/', Clicks: 13, Trend: '▼ 38%' },
];

function SectionCard({ children }: { children: ReactNode }) { return <section style={{ background: '#fff', border: '1px solid #D7E1EA', borderRadius: 12, padding: '1.25rem', marginBottom: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}>{children}</section>; }

export default function AugSepReport() {
  return <div style={{ background: '#F5F7F9', color: palette.text, padding: '1.5rem', fontFamily: "'Inter', 'Segoe UI', sans-serif", lineHeight: 1.6 }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <nav aria-label="Aug–Sep report sections" style={{ position: 'sticky', top: 78, zIndex: 20, display: 'flex', gap: '.4rem', overflowX: 'auto', padding: '.55rem', marginBottom: '1.25rem', background: '#fff', border: '1px solid #D7E1EA', borderRadius: 999, boxShadow: '0 4px 12px rgba(0,0,0,.08)' }}>{[['overview', 'Overview'], ['linkedin', 'LinkedIn'], ['analytics', 'Google Analytics'], ['techseo', 'Technical SEO'], ['comparison', 'vs. Last Period'], ['actions', 'Consultant Notes']].map(([id, label]) => <a key={id} href={`#aug-${id}`} style={{ whiteSpace: 'nowrap', padding: '.45rem .75rem', borderRadius: 999, background: '#EEF2F7', color: palette.navy, textDecoration: 'none', fontSize: '.76rem', fontWeight: 700 }}>{label}</a>)}</nav>
      <div id="aug-overview" style={{ scrollMarginTop: 150 }}><Hero /></div>

      <section id="aug-linkedin" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="1" title="LinkedIn Analytics" id="aug-linkedin-title" />
        <SectionCard><h3 style={{ color: palette.navy }}>1.1 — Content Highlights</h3><ReportImage src={`/${source.highlights}`} alt="LinkedIn content highlights" caption={source.highlights} /><ReportImage src={`/${source.metrics}`} alt="LinkedIn impressions metrics" caption={source.metrics} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="5,162" label="Impressions" change="79.1%" direction="down" accent={palette.red} /><KpiCard value="100" label="Reactions" change="77.2%" direction="down" accent={palette.red} /><KpiCard value="1" label="Comments" change="95.5%" direction="down" accent={palette.red} /><KpiCard value="0" label="Reposts" change="100%" direction="down" accent={palette.red} /></div><TrendChart kind="impressions" /><Callout tone="amber" title="Watch Point">Engagement dropped across every content metric. Last cycle's 24,705 impressions were an outlier peak — this is a return toward baseline, not a collapse, but the gap is large enough to diagnose.</Callout><Note>Last month's 24,705 impressions were a spike, not the new normal — one or two posts carried that number. This month is closer to where the page actually sits without a breakout post. 5,162 organic impressions off 12 posts tells me the cadence is fine; the hook isn't landing. I'd rather fix what makes a post travel than chase the peak again.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.2 — Follower Growth</h3><ReportImage src={`/${source.followerHighlights}`} alt="LinkedIn follower highlights" caption={source.followerHighlights} /><ReportImage src={`/${source.followerDemographics}`} alt="LinkedIn follower demographics" caption={source.followerDemographics} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="1,319" label="Total Followers" change="+38" direction="up" accent={palette.green} /><KpiCard value="33" label="New Followers" change="77.2%" direction="down" accent={palette.red} /></div><SortableTable headers={['Location', 'Followers', 'Share']} rows={followerRows} highlight={(row) => row.Location === 'Mumbai Metropolitan Region, India'} /><Note>33 new followers in a quiet content month is slower than I want, but the audience we are keeping is the right one — Mumbai, Pune, Ahmedabad, Vadodara are exactly the coatings and chemicals belts we are selling into. Istanbul in the top ten is a nice tell that the Nordmann and Paint Istanbul work is registering.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.3 — Visitor Metrics</h3><ReportImage src={`/${source.visitorHighlights}`} alt="LinkedIn visitor highlights" caption={source.visitorHighlights} /><ReportImage src={`/${source.visitorMetrics}`} alt="LinkedIn visitor metrics" caption={source.visitorMetrics} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="166" label="Page Views" change="37.4%" direction="down" accent={palette.red} /><KpiCard value="51" label="Unique Visitors" change="50.5%" direction="down" accent={palette.red} /><KpiCard value="0" label="Custom Button Clicks" change="fifth consecutive zero" direction="neutral" accent={palette.red} /></div><TrendChart kind="visitors" /><Callout tone="red" title="Critical">The LinkedIn page CTA button has now logged zero clicks for five straight cycles. This is a fixable configuration and label problem, not an audience problem.</Callout><Note>Five cycles. Zero button clicks. At this point the button is decoration. The label and the destination both need to change — “Visit website” pointed at the homepage is not a reason to click. I'll keep flagging this every month until it moves.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>1.5 — Competitive Benchmarking</h3><ReportImage src={`/${source.competitorHighlights}`} alt="LinkedIn competitor highlights" caption={source.competitorHighlights} /><ReportImage src={`/${source.competitorComparison}`} alt="LinkedIn competitor comparison" caption={source.competitorComparison} /><Callout tone="amber" title="Competitor highlights">1 comment on posts (93% below competitors) and 33 new followers (91.2% below competitors) in the last 31 days.</Callout><SortableTable headers={['Company', 'Followers', 'New Followers', 'Posts', 'Comments', 'Reactions']} rows={competitorRows} highlight={(row) => row.Company === 'Nadkarni SPC (You)'} /><Note>Here's the honest read: we published 12 posts — more than Prakash, Cardolite and Macro combined on a per-post basis — so the problem is not effort, it's pull. The whole peer set is down this month, Cardolite is our real like-for-like competitor and they are only putting out four posts. We are outworking the segment. We need to out-interest it.</Note></SectionCard>
      </section>

      <section id="aug-analytics" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="2" title="Google Analytics & Search Console" id="aug-analytics-title" />
        <SectionCard><h3 style={{ color: palette.navy }}>2.1 — GA4 Active Users</h3><ReportImage src={`/${source.activeUsers}`} alt="GA4 active users during the period" caption={source.activeUsers} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="841" label="Active Users" change="47.0%" direction="up" accent={palette.green} /><KpiCard value="2K" label="Views" change="24.5%" direction="up" accent={palette.green} /><KpiCard value="838" label="New Users" change="48.3%" direction="up" accent={palette.green} /></div><TrendChart kind="active" /><Note>This is the number I'd lead a client call with. 47% growth in active users and we're sitting at or above the peer median for our industry on most days. The website is doing the heavy lifting this cycle while LinkedIn catches its breath.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.2 — Geographic Performance</h3><ReportImage src={`/${source.countries}`} alt="GA4 active users by country" caption={source.countries} /><SortableTable headers={['Country', 'Users', 'Trend']} rows={countryRows} highlight={(row) => row.Country === 'United States'} /><Callout tone="green" title="Win">The US audience nearly doubled, and Japan, France and New Zealand jumped from a small base. International discovery is widening.</Callout><Note>The US doubling is the headline, but it comes with a catch we already know — US visitors see us in search and don't click through at the rate they should. The traffic is arriving; the US-facing copy and meta still need to earn the click.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.3 — Traffic Acquisition</h3><ReportImage src={`/${source.channels}`} alt="GA4 traffic acquisition by source" caption={source.channels} /><ReportImage src={`/${source.manualSources}`} alt="GA4 source traffic breakdown" caption={source.manualSources} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="975" label="Sessions" change="~19%" direction="up" accent={palette.teal} /><KpiCard value="453" label="Engaged Sessions" change="46.46% rate" direction="neutral" accent={palette.teal} /><KpiCard value="40s" label="Avg Engagement" change="per session" direction="neutral" accent={palette.teal} /><KpiCard value="5.20" label="Events / Session" change="period total" direction="neutral" accent={palette.teal} /></div><SortableTable headers={['Channel', 'Sessions', 'Share', 'Engaged', 'Rate', 'Time']} rows={channelRows} highlight={(row) => row.Channel === 'Organic Search'} /><Callout tone="amber" title="Watch Point">Direct traffic jumped to 60% of sessions. This usually signals untagged links, dark social, or AI referrals being misattributed as Direct. Organic Search is still the most engaged channel at 59.16% and 1m 21s.</Callout><Note>Two things to call out. First, Direct at 60% is not a victory lap — it's a measurement gap. We're almost certainly losing attribution on LinkedIn and AI clicks that land as Direct. UTM tags on every link we post fix most of this. Second, people arriving from ChatGPT are spending over a minute on the page. That's the AEO bet paying off.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.4 — Search Console Performance</h3><ReportImage src={`/${source.branded}`} alt="Branded versus non-branded search clicks" caption={source.branded} /><ReportImage src={`/${source.imageSearch}`} alt="Image search generating traffic" caption={source.imageSearch} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '.75rem' }}><KpiCard value="19%" label="Branded clicks" change="share" direction="neutral" accent={palette.navy} /><KpiCard value="81%" label="Non-branded clicks" change="healthy ratio" direction="up" accent={palette.green} /><KpiCard value="17" label="Image search clicks" change="additional source" direction="up" accent={palette.teal} /></div><Callout tone="green" title="Win">81% of search clicks are non-branded — people are finding NSPC through what it does, not just its name.</Callout><Note>81% non-branded is the number I'm proudest of on the SEO side. It means the phenalkamine and CNSL content is pulling in people who've never heard of Nadkarni. And 17 clicks from image search alone — with almost no deliberate image SEO — tells me alt text and filenames are low-hanging fruit.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.5 — Top Queries</h3><ReportImage src={`/${source.queries}`} alt="Queries leading to the site" caption={source.queries} /><SortableTable headers={['Query', 'Clicks', 'Trend']} rows={queryRows} highlight={(row) => row.Query === 'ether vs ester'} /><Callout tone="teal" title="Insight">The ether/ester query cluster is up 125% and now includes Spanish-language variants such as “enlace ester y eter”. The demand is real and multilingual.</Callout><Note>Spanish-language demand is a useful signal. The landing page's meta is still not built to capture it, so a focused rewrite can improve visibility without creating new content first.</Note></SectionCard>
        <SectionCard><h3 style={{ color: palette.navy }}>2.6 — Top Pages</h3><ReportImage src={`/${source.pages}`} alt="Content performance and top pages" caption={source.pages} /><SortableTable headers={['Page', 'URL', 'Clicks', 'Trend']} rows={pageRows} highlight={(row) => row.Page === 'Ethers vs. Esters: Bonds That Last!'} /><Note>The Ethers vs Esters page is the one to watch — page clicks are up 30%, the query cluster is up 125%, and Spanish searches are showing up. This page has wanted a meta rewrite for four cycles. The traffic is knocking; we keep leaving the door half-shut.</Note></SectionCard>
      </section>

      <section id="aug-techseo" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="3" title="Technical SEO" id="aug-techseo-title" /><SectionCard><h3 style={{ color: palette.navy }}>3.1 — Core Web Vitals</h3><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: '.75rem' }}><KpiCard value="56" label="Good mobile URLs" change="maintained" direction="up" accent={palette.green} /><KpiCard value="0" label="Poor URLs" change="clean sweep" direction="neutral" accent={palette.green} /><KpiCard value="11.3s" label="Previous page speed" change="fixed Jul 2026" direction="up" accent={palette.teal} /></div><Callout tone="green" title="Maintained">Mobile CWV remains a clean sweep: 56 good URLs. Page speed, HTTPS, llms.txt, and LocalBusiness schema are confirmed foundations.</Callout><Note>The technical foundation is in good shape — speed, CWV, schema, and HTTPS are all green. The open work is content-level: H1s and thin word counts on product pages, and the meta conflicts the plugin is still sorting.</Note></SectionCard><SectionCard><h3 style={{ color: palette.navy }}>3.2 — On-Page Work Tracker</h3><SortableTable headers={['Item', 'Scope', 'Status']} rows={[{ Item: 'H1 tags missing', Scope: '45 product pages', Status: 'In Progress' }, { Item: 'Word count under 300 words', Scope: '54 product pages', Status: 'In Progress' }, { Item: 'Multiple meta description conflicts', Scope: '74 pages', Status: 'In Progress — WordPress plugin' }, { Item: 'Ethers vs Esters meta rewrite', Scope: '1 key page', Status: 'Priority' }, { Item: 'Spanish meta descriptions', Scope: '2 priority pages', Status: 'Priority — new' }, { Item: 'Title tags', Scope: '9 + 3 pages', Status: 'Fixed Mar 2026' }, { Item: 'Missing / duplicate meta descriptions', Scope: '9 + 2 pages', Status: 'Fixed Mar 2026' }, { Item: 'HTTPS, llms.txt, LocalBusiness schema', Scope: 'Site-wide / homepage', Status: 'Implemented' }]} highlight={(row) => row.Status === 'Priority' || String(row.Status).includes('Priority')} /></SectionCard></section>

      <section id="aug-comparison" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="4" title="vs. Last Period — Jul 15 to Aug 14, 2026" id="aug-comparison-title" /><SectionCard><SortableTable headers={['Metric', 'Jul–Aug 26', 'Aug–Sep 26', 'Change']} rows={[{ Metric: 'LinkedIn Impressions', 'Jul–Aug 26': 24705, 'Aug–Sep 26': 5162, Change: '▼ 79.1%' }, { Metric: 'Reactions', 'Jul–Aug 26': 438, 'Aug–Sep 26': 100, Change: '▼ 77.2%' }, { Metric: 'Total Followers', 'Jul–Aug 26': 1281, 'Aug–Sep 26': 1319, Change: '▲ +38' }, { Metric: 'Page Views', 'Jul–Aug 26': 269, 'Aug–Sep 26': 166, Change: '▼ 37.4%' }, { Metric: 'CTA Button Clicks', 'Jul–Aug 26': 0, 'Aug–Sep 26': 0, Change: '→ unchanged' }, { Metric: 'Active Users', 'Jul–Aug 26': 576, 'Aug–Sep 26': 841, Change: '▲ 47.0%' }, { Metric: 'New Users', 'Jul–Aug 26': 562, 'Aug–Sep 26': 838, Change: '▲ 48.3%' }, { Metric: 'Sessions', 'Jul–Aug 26': 819, 'Aug–Sep 26': 975, Change: '▲ ~19%' }, { Metric: 'AI Assistant Sessions', 'Jul–Aug 26': 12, 'Aug–Sep 26': 15, Change: '▲ 25%' }, { Metric: 'US Active Users', 'Jul–Aug 26': 67, 'Aug–Sep 26': 132, Change: '▲ 97.0%' }]} highlight={(row) => String(row.Change).startsWith('▲')} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1rem' }}><Callout tone="green" title="What improved">Website traffic, active users, new users, sessions, US audience, AI-assistant discovery, and non-branded search all improved.</Callout><Callout tone="red" title="Needs attention">LinkedIn engagement fell back to baseline after last cycle's peak; Direct traffic spiked; organic social dipped; the CTA remains at zero.</Callout></div><Note>One side of the house is up 47%, the other is down 79%, and both are true. Last month LinkedIn had a viral moment and the site was quiet; this month it's the reverse. Averaged out, the trajectory is healthy — I just want the two channels peaking in the same month, not trading off.</Note></SectionCard></section>

      <section id="aug-actions" style={{ scrollMarginTop: 150, marginTop: '2rem' }}><SectionTitle number="5" title="Priority Actions" id="aug-actions-title" /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '1rem' }}>{[['HIGH', palette.red, 'Rewrite Ethers vs Esters metadata', 'Add a Spanish meta description; the query cluster is up 125% and page clicks are up 30%.'], ['HIGH', palette.red, 'Fix the LinkedIn CTA button', 'Change the label and destination to a specific reason-to-click landing page.'], ['HIGH', palette.red, 'Diagnose the LinkedIn engagement drop', 'Review the Jul–Aug breakout posts and rebuild the format; cadence is fine, the hook is not.'], ['MEDIUM', palette.amber, 'Add UTM tagging', 'Tag every posted link to reclaim attribution currently landing as Direct.'], ['MEDIUM', palette.amber, 'Capitalise on the US surge', 'Tune US-intent metadata and content so the doubled audience converts.'], ['MEDIUM', palette.amber, 'Ship Spanish meta descriptions', 'Prioritise Ethers vs Esters and Cathodic Disbondment.'], ['LOW', palette.green, 'Improve image SEO', 'Add descriptive alt text and filenames; image search already drives 17 clicks.'], ['LOW', palette.green, 'Monitor emerging geographies', 'Watch Japan, France, and New Zealand for a second month before localising.'], ['LOW', palette.green, 'Broaden follower reach', 'Target Delhi, Pune, Ahmedabad, and Vadodara industrial clusters.']].map(([priority, color, title, body]) => <article key={title} style={{ background: '#fff', border: '1px solid #D7E1EA', borderLeft: `5px solid ${color}`, borderRadius: 10, padding: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,.04)' }}><div style={{ color, fontSize: '.72rem', fontWeight: 800, letterSpacing: '.08em' }}>{priority} PRIORITY</div><h3 style={{ color: palette.navy, fontSize: '1rem', margin: '.45rem 0' }}>{title}</h3><p style={{ margin: 0, fontSize: '.86rem', color: palette.sub }}>{body}</p></article>)}</div><Note>The immediate priorities are simple: activate the LinkedIn CTA, strengthen Spanish search visibility, finish the product-page heading work, and restore attribution with UTMs.</Note></section>

      <footer style={{ marginTop: '2rem', padding: '1.5rem', background: palette.navy, color: '#fff', borderRadius: 12, fontSize: '.78rem' }}><h3 style={{ color: '#fff', fontSize: '1.1rem' }}>Data Source Index</h3><p style={{ opacity: .9 }}>All metrics in this report are transcribed directly from the supplied screenshots for August 15 – September 14, 2026. Images are clickable for expanded viewing.</p><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '.4rem', opacity: .88 }}>{Object.entries(source).map(([section, filename]) => <div key={section}><strong style={{ color: '#fff' }}>{section.replace(/([A-Z])/g, ' $1')}: </strong>{filename}</div>)}</div></footer>
    </div>
  </div>;
}
