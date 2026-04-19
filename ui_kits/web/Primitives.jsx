// Feiliks Web App — Metric card, status pill, small helpers
const MetricCard = ({ label, value, unit, delta, tone = 'up', foot, accent }) => (
  <div className={`metric-card ${accent ? 'accent' : ''}`}>
    <div className="metric-label">{label}</div>
    <div className="metric-value">
      <span className="metric-num">{value}</span>
      {unit && <span className="metric-unit">{unit}</span>}
    </div>
    {delta && (
      <div className={`metric-delta ${tone}`}>
        <span>{tone === 'up' ? '↑' : '↓'}</span>{delta}
      </div>
    )}
    {foot && <div className="metric-foot">{foot}</div>}
  </div>
);

const StatusPill = ({ tone = 'ok', children, dot = true }) => (
  <span className={`pill pill-${tone}`}>
    {dot && <span className="pill-dot"></span>}{children}
  </span>
);

const Tag = ({ children }) => <span className="tag">{children}</span>;

const Card = ({ title, eyebrow, action, children, padded = true }) => (
  <div className="card">
    {(title || eyebrow || action) && (
      <div className="card-head">
        <div>
          {eyebrow && <div className="card-eyebrow">{eyebrow}</div>}
          {title && <div className="card-title">{title}</div>}
        </div>
        {action}
      </div>
    )}
    <div className={padded ? 'card-body' : 'card-body-flush'}>{children}</div>
  </div>
);

const Button = ({ kind = 'primary', size = 'md', children, ...rest }) => (
  <button className={`btn btn-${kind} btn-${size}`} {...rest}>{children}</button>
);

window.MetricCard = MetricCard;
window.StatusPill = StatusPill;
window.Tag = Tag;
window.Card = Card;
window.Button = Button;
