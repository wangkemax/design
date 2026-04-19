// Feiliks Web App — Warehouses page with a map-ish visualization
const Warehouses = () => {
  const hubs = [
    { name: 'Kunshan & Shanghai', region: 'Eastern China', area: '617,000', util: 87, cert: '3-star Green', tier: 1, x: 76, y: 42 },
    { name: 'Guangzhou', region: 'Southern China', area: '125,000', util: 74, cert: '2-star Green', tier: 1, x: 66, y: 76 },
    { name: 'Chengdu', region: 'Southwestern', area: '167,000', util: 69, cert: '2-star Green', tier: 1, x: 42, y: 58 },
    { name: 'Beijing', region: 'Northern China', area: '25,000', util: 58, cert: '1-star Green', tier: 1, x: 68, y: 24 },
    { name: 'Xi\'an', region: 'Northwestern', area: '21,000', util: 52, cert: '—', tier: 2, x: 52, y: 40 },
    { name: 'Shenyang', region: 'Northeast', area: '18,000', util: 61, cert: '1-star Green', tier: 2, x: 78, y: 20 },
    { name: 'Wuhan', region: 'Central', area: '14,000', util: 63, cert: '—', tier: 2, x: 62, y: 54 },
    { name: 'Kuala Lumpur', region: 'South East Asia', area: '50,000', util: 71, cert: '—', tier: 2, x: 44, y: 90 },
  ];
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Network</div>
          <h1 className="page-title">Warehouses</h1>
          <p className="page-sub">1,000,000+ m² across 8 regions · 3,000 employees · Leading brand in SCM for nearly 30 years</p>
        </div>
        <div className="page-actions">
          <Button kind="secondary">Filter</Button>
          <Button kind="primary">Add facility</Button>
        </div>
      </div>

      <div className="grid-3-2">
        <Card eyebrow="Geography" title="Footprint · China + SEA" padded={false}>
          <div className="map">
            {hubs.map(h => (
              <div key={h.name}
                   className={`map-pin tier-${h.tier}`}
                   style={{ left: h.x + '%', top: h.y + '%' }}
                   title={h.name}>
                <span className="map-dot"></span>
                <span className="map-label">{h.name}</span>
              </div>
            ))}
            <svg className="map-outline" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M20,30 Q35,18 55,18 Q75,18 82,28 Q90,38 86,52 Q80,68 70,78 Q55,88 40,86 Q25,82 18,68 Q12,52 20,30 Z"
                    fill="#F3F4FB" stroke="#D9DBE6" strokeWidth="0.3" />
            </svg>
            <div className="map-legend">
              <span><span className="dot tier-1"></span>1st-tier hub</span>
              <span><span className="dot tier-2"></span>2nd-tier hub</span>
            </div>
          </div>
        </Card>

        <Card eyebrow="Certifications" title="Green warehouse status">
          <div className="cert-list">
            <div className="cert-row"><div><div className="cert-name">ISO 14001</div><div className="cert-sub">BSI · Environmental Mgmt</div></div><StatusPill tone="eco">Certified</StatusPill></div>
            <div className="cert-row"><div><div className="cert-name">3-star Green Warehouse</div><div className="cert-sub">CWDA · First Class</div></div><StatusPill tone="eco">Certified</StatusPill></div>
            <div className="cert-row"><div><div className="cert-name">APAC Carbon Neutrality</div><div className="cert-sub">Innovation Demo Community</div></div><StatusPill tone="ok">Member</StatusPill></div>
            <div className="cert-row"><div><div className="cert-name">CDP disclosure</div><div className="cert-sub">Target A-level (now B)</div></div><StatusPill tone="warn">In progress</StatusPill></div>
          </div>
        </Card>
      </div>

      <Card eyebrow="Facilities" title="All warehouses" padded={false}>
        <table className="table">
          <thead><tr><th>Hub</th><th>Region</th><th className="num">Area (m²)</th><th>Utilization</th><th>Certification</th><th>Tier</th></tr></thead>
          <tbody>
            {hubs.map(h => (
              <tr key={h.name}>
                <td style={{fontWeight:600}}>{h.name}</td>
                <td>{h.region}</td>
                <td className="num mono">{h.area}</td>
                <td>
                  <div className="util-bar"><div className="util-fill" style={{width: h.util + '%'}} /></div>
                  <span className="util-val mono">{h.util}%</span>
                </td>
                <td>{h.cert !== '—' ? <Tag>{h.cert}</Tag> : <span style={{color:'var(--fg-subtle)'}}>—</span>}</td>
                <td><StatusPill tone={h.tier === 1 ? 'info' : 'neutral'} dot={h.tier===1}>Tier {h.tier}</StatusPill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

window.Warehouses = Warehouses;
