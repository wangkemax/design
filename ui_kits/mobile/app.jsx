// Feiliks Mobile App — Driver & warehouse companion
// Screens: Login -> Today (dispatches) -> Shipment detail -> Scan
const { useState } = React;

const StatusBar = () => (
  <div className="statusbar">
    <span className="sb-time">09:41</span>
    <span className="sb-right">
      <span className="sb-signal">●●●●○</span>
      <span className="sb-wifi">◆</span>
      <span className="sb-batt">100%</span>
    </span>
  </div>
);

const HomeIndicator = () => <div className="home-ind"><span/></div>;

const TabBar = ({ tab, onTab }) => {
  const tabs = [
    { id: 'today', label: 'Today', ico: '◉' },
    { id: 'scan', label: 'Scan', ico: '▣' },
    { id: 'map', label: 'Map', ico: '◎' },
    { id: 'me', label: 'Me', ico: '◔' },
  ];
  return (
    <nav className="tabbar">
      {tabs.map(t => (
        <button key={t.id}
                className={`tab ${tab === t.id ? 'active' : ''}`}
                onClick={() => onTab(t.id)}>
          <span className="tab-ico">{t.ico}</span>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Login = ({ onLogin }) => (
  <div className="scr login">
    <div className="login-top">
      <img src="../../assets/logo-full.png" className="login-logo" />
      <div className="login-tag">Driver & warehouse companion</div>
    </div>
    <div className="login-form">
      <label>Employee ID</label>
      <input className="input" defaultValue="DRV-402" />
      <label>Password</label>
      <input className="input" type="password" defaultValue="········" />
      <button className="btn-primary" onClick={onLogin}>Sign in</button>
      <button className="btn-ghost">Forgot password?</button>
    </div>
    <div className="login-foot">
      <span>© 2026 Feiliks · 飞力达</span>
      <span>v4.2.1</span>
    </div>
  </div>
);

const Today = ({ onOpen }) => (
  <div className="scr today">
    <header className="m-head">
      <div>
        <div className="m-eyebrow">Today · Apr 19</div>
        <h1 className="m-title">3 dispatches</h1>
      </div>
      <button className="avatar">MW</button>
    </header>
    <div className="m-summary">
      <div className="sum-cell"><div className="sum-v">2</div><div className="sum-k">On time</div></div>
      <div className="sum-cell"><div className="sum-v" style={{color:'var(--warning)'}}>1</div><div className="sum-k">At risk</div></div>
      <div className="sum-cell"><div className="sum-v" style={{color:'var(--eco)'}}>77<span className="sum-u">kg</span></div><div className="sum-k">CO₂ saved</div></div>
    </div>
    <section className="m-section">
      <div className="m-section-head">NEXT UP</div>
      <button className="dispatch hero" onClick={() => onOpen('SH-8831')}>
        <div className="d-top">
          <span className="pill pill-ok"><span className="pill-dot"/>Dispatch 14:30</span>
          <span className="tag">LNG · eco</span>
        </div>
        <div className="d-route">Shanghai → Shenzhen</div>
        <div className="d-meta">
          <span>1,458 km</span><span>·</span><span>50 m³ · 82% full</span><span>·</span><span>Lenovo</span>
        </div>
        <div className="d-progress"><div className="d-progress-fill" style={{width:'12%'}}/></div>
      </button>
    </section>
    <section className="m-section">
      <div className="m-section-head">LATER TODAY</div>
      <button className="dispatch" onClick={() => onOpen('SH-8835')}>
        <div className="d-top">
          <span className="pill pill-ok"><span className="pill-dot"/>16:00</span>
          <span className="tag">EV Van</span>
        </div>
        <div className="d-route">Hefei → Shanghai</div>
        <div className="d-meta"><span>486 km</span><span>·</span><span>BYD</span></div>
      </button>
      <button className="dispatch" onClick={() => onOpen('SH-8832')}>
        <div className="d-top">
          <span className="pill pill-warn"><span className="pill-dot"/>At risk · weather</span>
          <span className="tag">Road</span>
        </div>
        <div className="d-route">Kunshan → Chengdu</div>
        <div className="d-meta"><span>1,922 km</span><span>·</span><span>Gree</span></div>
      </button>
    </section>
  </div>
);

const ShipmentDetail = ({ onBack, onScan }) => (
  <div className="scr detail">
    <header className="m-head topbar">
      <button className="icon" onClick={onBack}>‹</button>
      <div className="m-head-title">WB-FLK-…-8831</div>
      <button className="icon">⋯</button>
    </header>

    <div className="detail-hero">
      <div className="eyebrow" style={{color:'rgba(255,255,255,0.7)'}}>Shipment · LNG truck</div>
      <div className="hero-route">Shanghai → Shenzhen</div>
      <div className="hero-meta">
        <span>1,458 km</span><span>·</span><span>ETA Apr 20 · 09:15</span>
      </div>
      <div className="hero-bar"><div className="hero-bar-fill" style={{width:'12%'}}/></div>
      <div className="hero-stops">
        <span className="hero-stop active">Shanghai</span>
        <span className="hero-stop">Hangzhou</span>
        <span className="hero-stop">Fuzhou</span>
        <span className="hero-stop">Shenzhen</span>
      </div>
    </div>

    <section className="m-section">
      <div className="kvcard">
        <div className="kvrow"><span>Customer</span><b>Lenovo</b></div>
        <div className="kvrow"><span>Cargo</span><b>42 SKUs · 374 kg</b></div>
        <div className="kvrow"><span>Driver</span><b>Wang J. (you)</b></div>
        <div className="kvrow eco"><span>CO₂ vs diesel</span><b>−12% (77 kg saved)</b></div>
      </div>
    </section>

    <section className="m-section">
      <div className="m-section-head">TIMELINE</div>
      <ol className="m-timeline">
        <li className="done"><span className="tl-dot"/><div><div className="tl-title">Order received</div><div className="tl-sub">Apr 18 · 16:02</div></div></li>
        <li className="done"><span className="tl-dot"/><div><div className="tl-title">Picked at Shanghai hub</div><div className="tl-sub">Apr 19 · 13:45</div></div></li>
        <li className="active"><span className="tl-dot"/><div><div className="tl-title">In transit · Hangzhou</div><div className="tl-sub">Now</div></div></li>
        <li><span className="tl-dot"/><div><div className="tl-title">Arrive Shenzhen DC</div><div className="tl-sub">Apr 20 · 09:15</div></div></li>
      </ol>
    </section>

    <div className="scr-actions">
      <button className="btn-secondary" onClick={onScan}>Scan</button>
      <button className="btn-primary">Start trip</button>
    </div>
  </div>
);

const Scan = ({ onBack }) => (
  <div className="scr scan">
    <header className="m-head topbar">
      <button className="icon" onClick={onBack}>‹</button>
      <div className="m-head-title">Scan manifest</div>
      <button className="icon">✹</button>
    </header>
    <div className="scan-view">
      <div className="scan-frame">
        <span className="corner tl"/><span className="corner tr"/>
        <span className="corner bl"/><span className="corner br"/>
        <div className="scan-line"/>
      </div>
      <div className="scan-hint">Align QR within the frame</div>
    </div>
    <div className="scan-recent">
      <div className="m-section-head">RECENTLY SCANNED</div>
      <div className="scan-row"><span className="mono">LNV-TB-X1-13</span><span>ThinkBook X1 · 13”</span><span className="pill pill-ok"><span className="pill-dot"/>12</span></div>
      <div className="scan-row"><span className="mono">LNV-BT-55W</span><span>Battery · 55Wh</span><span className="pill pill-ok"><span className="pill-dot"/>240</span></div>
      <div className="scan-row"><span className="mono">LNV-BOX-M</span><span>Honeycomb filler</span><span className="pill pill-ok"><span className="pill-dot"/>180</span></div>
    </div>
  </div>
);

function MobileApp() {
  const [screen, setScreen] = useState('login');
  let content;
  if (screen === 'login') content = <Login onLogin={() => setScreen('today')} />;
  else if (screen === 'today') content = <Today onOpen={() => setScreen('detail')} />;
  else if (screen === 'detail') content = <ShipmentDetail onBack={() => setScreen('today')} onScan={() => setScreen('scan')} />;
  else if (screen === 'scan') content = <Scan onBack={() => setScreen('detail')} />;

  const showTabs = ['today'].includes(screen);

  return (
    <div className="phone-stage">
      <div className="phone">
        <div className="phone-screen">
          <StatusBar />
          {content}
          {showTabs && <TabBar tab="today" onTab={() => {}} />}
          <HomeIndicator />
        </div>
      </div>
      <div className="phone-caption">
        Tap screens to navigate ·
        {' '}<button className="link" onClick={() => setScreen('login')}>Login</button>
        {' · '}<button className="link" onClick={() => setScreen('today')}>Today</button>
        {' · '}<button className="link" onClick={() => setScreen('detail')}>Detail</button>
        {' · '}<button className="link" onClick={() => setScreen('scan')}>Scan</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<MobileApp />);
