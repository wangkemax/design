// Feiliks Web App — Topbar component
const Topbar = ({ user = 'Max W.' }) => (
  <header className="topbar">
    <div className="topbar-left">
      <img src="../../assets/logo-full.png" alt="Feiliks" className="topbar-logo" />
      <div className="topbar-crumb">
        <span>Ops</span>
        <span className="sep">/</span>
        <span>Overview</span>
      </div>
    </div>
    <div className="topbar-right">
      <div className="topbar-search">
        <span className="search-ico">⌕</span>
        <input placeholder="Search waybills, hubs, customers…" />
        <kbd>⌘K</kbd>
      </div>
      <button className="icon-btn" title="Notifications">
        <span>◎</span>
        <span className="dot"></span>
      </button>
      <div className="avatar">{user.split(' ').map(s=>s[0]).join('').slice(0,2)}</div>
    </div>
  </header>
);

window.Topbar = Topbar;
