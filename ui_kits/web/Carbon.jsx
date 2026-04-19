// Feiliks Web App — Carbon / Sustainability page
const Carbon = () => (
  <div className="page">
    <div className="page-head">
      <div>
        <div className="page-eyebrow">Sustainability · Q2 2026</div>
        <h1 className="page-title">Carbon performance</h1>
        <p className="page-sub">Based on EATNS Carbon Management Standard · Fudan University partnership · CDP B-level (target A)</p>
      </div>
      <div className="page-actions">
        <Button kind="secondary">Share with customer</Button>
        <Button kind="primary">Generate ESG report</Button>
      </div>
    </div>

    <div className="metric-grid">
      <MetricCard label="YTD reduction" value="1,296" unit="T CO₂e" delta="+14% vs plan" tone="up" accent />
      <MetricCard label="Equivalent trees" value="72,000" unit="/yr" foot="Planted offset equivalent" />
      <MetricCard label="Clean-energy share" value="79" unit="%" delta="+6 pts" tone="up" />
      <MetricCard label="Lanes on LNG/EV" value="60" unit="of 214" delta="+12 this quarter" tone="up" />
    </div>

    <div className="grid-2">
      <Card eyebrow="Pathway" title="Green pathway contribution">
        <div className="pathway">
          <PathBar label="New energy vehicles" value={1027} max={1300} />
          <PathBar label="Warehouse automation" value={111} max={1300} />
          <PathBar label="Intelligent lighting" value={73} max={1300} />
          <PathBar label="Rainwater recycling" value={7} max={1300} />
          <PathBar label="Transport optimization" value={17} max={1300} />
          <PathBar label="Reusable consumables" value={60} max={1300} />
        </div>
      </Card>
      <Card eyebrow="Customer" title="Carbon reconciliation"
            action={<Button kind="ghost" size="sm">This quarter ▾</Button>}>
        <table className="table inline">
          <thead><tr><th>Customer</th><th className="num">Lanes</th><th className="num">Saved (T)</th><th>Trend</th></tr></thead>
          <tbody>
            <tr><td>Lenovo</td><td className="num mono">42</td><td className="num mono">418</td><td><Spark values={[22,26,28,32,38,42]} /></td></tr>
            <tr><td>CATL</td><td className="num mono">28</td><td className="num mono">312</td><td><Spark values={[14,18,24,27,30,36]} /></td></tr>
            <tr><td>Gree</td><td className="num mono">18</td><td className="num mono">184</td><td><Spark values={[10,12,13,16,18,21]} /></td></tr>
            <tr><td>BYD</td><td className="num mono">22</td><td className="num mono">226</td><td><Spark values={[8,14,18,22,28,34]} /></td></tr>
            <tr><td>Midea</td><td className="num mono">14</td><td className="num mono">156</td><td><Spark values={[12,13,15,14,17,18]} /></td></tr>
          </tbody>
        </table>
      </Card>
    </div>

    <Card eyebrow="Best practice" title="Case studies">
      <div className="case-grid">
        <Case title="Notebook parts warehouse" value="1,218 T/yr" subtitle="Photovoltaic + AS/RS + smart lighting + rainwater recycling" />
        <Case title="Fashion brand — LNG fleet" value="10 T/yr" subtitle=">200 trips/mo · emission −12% vs diesel" />
        <Case title="Handbag city distribution" value="7 T/yr" subtitle="Electric vans · <50km per trip" />
        <Case title="National reusable containers" value="60 T/yr" subtitle="400 boxes · 12× turnover/mo · 5–8yr life" />
      </div>
    </Card>
  </div>
);

const PathBar = ({ label, value, max }) => (
  <div className="path">
    <div className="path-label">{label}</div>
    <div className="path-track"><div className="path-fill" style={{width: (value/max*100) + '%'}} /></div>
    <div className="path-value mono">{value}<span className="path-u"> T/yr</span></div>
  </div>
);

const Spark = ({ values }) => {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const W = 80, H = 24;
  const pts = values.map((v, i) => [
    (i / (values.length - 1)) * W,
    H - ((v - min) / (max - min || 1)) * (H - 4) - 2
  ]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <path d={d} stroke="#2F7A54" strokeWidth="1.5" fill="none" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="2" fill="#2F7A54" />
    </svg>
  );
};

const Case = ({ title, value, subtitle }) => (
  <div className="case">
    <div className="case-value">{value}</div>
    <div className="case-title">{title}</div>
    <div className="case-sub">{subtitle}</div>
  </div>
);

window.Carbon = Carbon;
