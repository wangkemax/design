// Feiliks Web App — Shipment detail page
const ShipmentDetail = () => (
  <div className="page">
    <div className="page-head">
      <div>
        <div className="page-eyebrow">Shipment · WB-FLK-20260419-8831</div>
        <h1 className="page-title">Shanghai → Shenzhen</h1>
        <p className="page-sub">LNG truck · 1,458 km · Customer Lenovo · <StatusPill tone="ok">In transit — on time</StatusPill></p>
      </div>
      <div className="page-actions">
        <Button kind="secondary">Share link</Button>
        <Button kind="secondary">Reassign driver</Button>
        <Button kind="primary">Mark delivered</Button>
      </div>
    </div>

    <div className="grid-3-2">
      <Card eyebrow="Route" title="Lane trace" padded={false}>
        <div className="lane-map">
          <svg viewBox="0 0 600 220" width="100%" height="100%">
            <defs>
              <linearGradient id="lanegrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1A2188" />
                <stop offset="65%" stopColor="#3340C7" />
                <stop offset="100%" stopColor="#B6B9CB" />
              </linearGradient>
            </defs>
            {/* coast outline stub */}
            <path d="M40,40 Q160,80 180,130 T360,170 T560,200" stroke="#E5E7EF" strokeWidth="2" fill="none" strokeDasharray="4 4" />
            <path d="M60,80 C180,100 260,120 380,140 S520,180 540,180"
                  stroke="url(#lanegrad)" strokeWidth="3" fill="none" />
            {/* stops */}
            <g>
              <circle cx="60" cy="80" r="7" fill="#1A2188" />
              <text x="60" y="60" textAnchor="middle" fill="#0B0D1F" fontSize="11" fontWeight="600">Shanghai</text>
              <text x="60" y="100" textAnchor="middle" fill="#878BA3" fontSize="10">14:30 CST</text>
            </g>
            <g>
              <circle cx="280" cy="128" r="6" fill="#3340C7" />
              <text x="280" y="108" textAnchor="middle" fill="#0B0D1F" fontSize="11" fontWeight="600">Hangzhou</text>
              <text x="280" y="148" textAnchor="middle" fill="#878BA3" fontSize="10">transit</text>
            </g>
            <g>
              <circle cx="420" cy="152" r="6" fill="#B6B9CB" />
              <text x="420" y="132" textAnchor="middle" fill="#0B0D1F" fontSize="11" fontWeight="600">Fuzhou</text>
              <text x="420" y="172" textAnchor="middle" fill="#878BA3" fontSize="10">pass-thru</text>
            </g>
            <g>
              <circle cx="540" cy="180" r="7" fill="#B6B9CB" stroke="#1A2188" strokeWidth="2" />
              <text x="540" y="160" textAnchor="middle" fill="#0B0D1F" fontSize="11" fontWeight="600">Shenzhen</text>
              <text x="540" y="200" textAnchor="middle" fill="#878BA3" fontSize="10">ETA 09:15</text>
            </g>
          </svg>
        </div>
      </Card>

      <Card eyebrow="Key figures" title="Trip metrics">
        <div className="kv-grid">
          <KV k="Distance" v="1,458 km" />
          <KV k="Duration" v="18h 45m" />
          <KV k="Mode" v="LNG truck · 9.7m" />
          <KV k="Capacity" v="50 m³ · 82% full" />
          <KV k="CO₂ vs diesel" v="−12% (77 kg)" eco />
          <KV k="Driver" v="Wang J. · #DRV-402" />
        </div>
      </Card>
    </div>

    <div className="grid-2">
      <Card eyebrow="Timeline" title="Milestones">
        <ol className="timeline">
          <li className="done">
            <span className="tl-dot"></span>
            <div><div className="tl-title">Order received</div><div className="tl-sub">Apr 18 · 16:02 CST</div></div>
          </li>
          <li className="done">
            <span className="tl-dot"></span>
            <div><div className="tl-title">Picked at Shanghai hub</div><div className="tl-sub">Apr 19 · 13:45 CST</div></div>
          </li>
          <li className="active">
            <span className="tl-dot"></span>
            <div><div className="tl-title">In transit · Hangzhou segment</div><div className="tl-sub">Now · 31.2° N, 121.4° E</div></div>
          </li>
          <li>
            <span className="tl-dot"></span>
            <div><div className="tl-title">Arrive at Shenzhen DC</div><div className="tl-sub">Apr 20 · 09:15 CST (est.)</div></div>
          </li>
          <li>
            <span className="tl-dot"></span>
            <div><div className="tl-title">Customer delivery</div><div className="tl-sub">Apr 20 · 11:00 CST (est.)</div></div>
          </li>
        </ol>
      </Card>

      <Card eyebrow="Cargo" title="Manifest · 42 SKUs" action={<Button kind="ghost" size="sm">Export CSV</Button>}>
        <div className="manifest">
          <ManifestRow sku="LNV-TB-X1-13" desc="ThinkBook X1 · 13” chassis" qty="12" weight="164 kg" />
          <ManifestRow sku="LNV-BT-55W" desc="Battery pack · 55Wh" qty="240" weight="48 kg" tags={['Li-ion','UN3480']} />
          <ManifestRow sku="LNV-BOX-M" desc="Honeycomb filler box · M" qty="180" weight="22 kg" tags={['Recyclable']} />
          <ManifestRow sku="LNV-DSP-14" desc="Display panel · 14”" qty="60" weight="86 kg" />
          <ManifestRow sku="LNV-PSU-65" desc="PSU · 65W USB-C" qty="240" weight="54 kg" />
        </div>
      </Card>
    </div>
  </div>
);

const KV = ({ k, v, eco }) => (
  <div className="kv">
    <div className="kv-k">{k}</div>
    <div className={`kv-v ${eco ? 'eco' : ''}`}>{v}</div>
  </div>
);

const ManifestRow = ({ sku, desc, qty, weight, tags = [] }) => (
  <div className="manifest-row">
    <div className="manifest-sku mono">{sku}</div>
    <div className="manifest-desc">
      {desc}
      {tags.length > 0 && <div className="manifest-tags">{tags.map(t => <Tag key={t}>{t}</Tag>)}</div>}
    </div>
    <div className="manifest-qty mono">×{qty}</div>
    <div className="manifest-weight mono">{weight}</div>
  </div>
);

window.ShipmentDetail = ShipmentDetail;
