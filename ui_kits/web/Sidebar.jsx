// Feiliks Web App — Sidebar component
const Sidebar = ({ active, onNav, collapsed }) => {
  const items = [
    { id: 'overview', label: 'Overview', ico: '◉' },
    { id: 'shipments', label: 'Shipments', ico: '▤', count: 24 },
    { id: 'warehouses', label: 'Warehouses', ico: '▦' },
    { id: 'fleet', label: 'Fleet', ico: '▥' },
    { id: 'customers', label: 'Customers', ico: '◔' },
  ];
  const eco = [
    { id: 'carbon', label: 'Carbon', ico: '◈' },
    { id: 'reports', label: 'ESG reports', ico: '▣' },
  ];
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-brand">
        <img src="../../assets/logo-full.png" alt="Feiliks" />
      </div>
      <nav className="sidebar-nav">
        {items.map(i => (
          <div key={i.id}
               className={`nav-item ${active === i.id ? 'active' : ''}`}
               onClick={() => onNav(i.id)}>
            <span className="nav-ico">{i.ico}</span>
            <span className="nav-label">{i.label}</span>
            {i.count != null && <span className="nav-count">{i.count}</span>}
          </div>
        ))}
        <div className="nav-section">Sustainability</div>
        {eco.map(i => (
          <div key={i.id}
               className={`nav-item ${active === i.id ? 'active' : ''}`}
               onClick={() => onNav(i.id)}>
            <span className="nav-ico">{i.ico}</span>
            <span className="nav-label">{i.label}</span>
          </div>
        ))}
      </nav>
      <div className="sidebar-foot">
        <div className="org">
          <div className="org-mark">F</div>
          <div className="org-meta">
            <div className="org-name">FEILIKS HQ</div>
            <div className="org-sub">Shanghai · v4.2</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

window.Sidebar = Sidebar;
