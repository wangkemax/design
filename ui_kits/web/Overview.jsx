// Feiliks Web App — Overview page (primary dashboard view)
const Overview = () => (
  <div className="page">
    <div className="page-head">
      <div>
        <div className="page-eyebrow">Dashboard</div>
        <h1 className="page-title">Good afternoon, Max</h1>
        <p className="page-sub">3 active alerts across the China network · Last synced 14:32 CST</p>
      </div>
      <div className="page-actions">
        <Button kind="secondary">Export report</Button>
        <Button kind="primary">New shipment</Button>
      </div>
    </div>

    <div className="metric-grid">
      <MetricCard label="Active shipments" value="2,481" delta="+124 today" tone="up" accent />
      <MetricCard label="On-time rate" value="94.2" unit="%" delta="+1.3 vs last wk" tone="up" />
      <MetricCard label="Carbon saved" value="1,296" unit="T/yr" delta="+8.1%" tone="up" foot="vs 2022 baseline" />
      <MetricCard label="Delayed lanes" value="3" unit="active" delta="−1 since 08:00" tone="down" />
    </div>

    <div className="grid-2">
      <Card eyebrow="Network" title="Throughput by region" action={<Button kind="ghost" size="sm">This month ▾</Button>}>
        <RegionBars />
      </Card>
      <Card eyebrow="Operations" title="Today's activity" action={<Button kind="ghost" size="sm">View all</Button>}>
        <ActivityList />
      </Card>
    </div>

    <Card eyebrow="Shipments" title="Active lanes"
          action={<div style={{display:'flex',gap:8}}>
            <Button kind="secondary" size="sm">Filter</Button>
            <Button kind="secondary" size="sm">Export</Button>
          </div>} padded={false}>
      <ShipmentsTable />
    </Card>
  </div>
);

const RegionBars = () => {
  const rows = [
    { name: 'Eastern China', sub: '617,000 m²', v: 100, label: '2.4M pkgs' },
    { name: 'Southwestern', sub: '167,000 m²', v: 62, label: '1.5M pkgs' },
    { name: 'Southern China', sub: '125,000 m²', v: 48, label: '1.2M pkgs' },
    { name: 'Northern China', sub: '25,000 m²', v: 18, label: '430K pkgs' },
    { name: 'Northwestern', sub: '21,000 m²', v: 14, label: '340K pkgs' },
    { name: 'South East Asia', sub: '50,000 m²', v: 22, label: '510K pkgs' },
  ];
  return (
    <div className="bars">
      {rows.map(r => (
        <div key={r.name} className="bar-row">
          <div className="bar-meta">
            <div className="bar-name">{r.name}</div>
            <div className="bar-sub">{r.sub}</div>
          </div>
          <div className="bar-track"><div className="bar-fill" style={{width: r.v + '%'}} /></div>
          <div className="bar-val">{r.label}</div>
        </div>
      ))}
    </div>
  );
};

const ActivityList = () => {
  const items = [
    { t: '14:30', dot: 'ok', title: 'Dispatch queued · SH-8831', body: 'Shanghai → Shenzhen · LNG truck' },
    { t: '13:58', dot: 'info', title: 'AGV fleet online · KUN-B2', body: '32 units · 99.8% uptime' },
    { t: '13:14', dot: 'warn', title: 'Weather advisory · G50', body: 'Rerouting 2 lanes via G42' },
    { t: '12:40', dot: 'ok', title: 'Delivery confirmed · SH-8826', body: 'Signed by customer at Wuxi DC' },
    { t: '11:02', dot: 'err', title: 'Exception · SH-8812', body: 'Driver reported mechanical issue' },
  ];
  return (
    <ul className="activity">
      {items.map((i, idx) => (
        <li key={idx}>
          <span className="act-time">{i.t}</span>
          <span className={`act-dot ${i.dot}`}></span>
          <div className="act-body">
            <div className="act-title">{i.title}</div>
            <div className="act-sub">{i.body}</div>
          </div>
        </li>
      ))}
    </ul>
  );
};

const ShipmentsTable = () => {
  const rows = [
    { wb: 'WB-8831', route: 'Shanghai → Shenzhen', cust: 'Lenovo', mode: 'LNG', dist: '1,458 km', eta: '09:15 · Apr 20', status: 'ok', label: 'On time', eco: true },
    { wb: 'WB-8832', route: 'Kunshan → Chengdu', cust: 'Gree', mode: 'Road', dist: '1,922 km', eta: '+2h 10m', status: 'err', label: 'Delayed' },
    { wb: 'WB-8833', route: 'Shenyang → Beijing', cust: 'CATL', mode: 'Road', dist: '699 km', eta: '16:40 · Apr 19', status: 'ok', label: 'On time' },
    { wb: 'WB-8834', route: 'Guangzhou → Xi\'an', cust: 'Midea', mode: 'Rail', dist: '1,856 km', eta: '22:00 · Apr 20', status: 'warn', label: 'At risk' },
    { wb: 'WB-8835', route: 'Hefei → Shanghai', cust: 'BYD', mode: 'EV Van', dist: '486 km', eta: '18:30 · Apr 19', status: 'ok', label: 'On time', eco: true },
    { wb: 'WB-8836', route: 'Kunming → Nanning', cust: 'Haier', mode: 'Road', dist: '678 km', eta: '11:00 · Apr 20', status: 'ok', label: 'On time' },
  ];
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Waybill</th><th>Route</th><th>Customer</th><th>Mode</th>
          <th className="num">Distance</th><th>ETA</th><th>Status</th><th></th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.wb} className={i === 0 ? 'selected' : ''}>
            <td className="mono">{r.wb}</td>
            <td>{r.route}</td>
            <td>{r.cust}</td>
            <td>{r.eco ? <Tag>{r.mode} · eco</Tag> : r.mode}</td>
            <td className="num mono">{r.dist}</td>
            <td className="mono">{r.eta}</td>
            <td><StatusPill tone={r.status}>{r.label}</StatusPill></td>
            <td style={{textAlign:'right'}}><button className="row-action">⋯</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

window.Overview = Overview;
