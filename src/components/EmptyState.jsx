export default function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-radar">
        <div className="empty-radar-inner">
          <div className="empty-radar-line" />
          <div className="empty-radar-dot" />
        </div>
      </div>
      <div className="empty-title">SCANNING...</div>
      <p className="empty-sub">
        Enter any city to get live weather conditions and early natural disaster alerts.
      </p>
    </div>
  );
}
