export default function SettingsPage({
  compact,
  notify,
  onToggleCompact,
  onToggleNotify,
  onResetData,
}) {
  return (
    <section className="page active">
      <div className="page-heading">
        <div>
          <h2>Settings</h2>
          <p>Customize your attendance portal</p>
        </div>
      </div>

      <div className="panel settings-list">
        <label className="setting-row">
          <span>
            <b>Compact table view</b>
            <small>Reduce table spacing on smaller screens</small>
          </span>
          <input
            type="checkbox"
            checked={compact}
            onChange={(e) => onToggleCompact(e.target.checked)}
          />
        </label>

        <label className="setting-row">
          <span>
            <b>Show notifications</b>
            <small>Display attendance alert messages</small>
          </span>
          <input
            type="checkbox"
            checked={notify}
            onChange={(e) => onToggleNotify(e.target.checked)}
          />
        </label>

        <button type="button" className="danger-btn" onClick={onResetData}>
          Reset Demo Data
        </button>
      </div>
    </section>
  );
}
