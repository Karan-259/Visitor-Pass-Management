import Icon from '../ui/Icon'

function Topbar({ search, onSearch }) {
  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>Visitor management</strong></div>
      <div className="topbar-actions">
        <label className="search-box">
          <Icon name="search" size={17} />
          <input
            aria-label="Search visitors"
            placeholder="Search visitors..."
            value={search}
            onChange={(event) => onSearch(event.target.value)}
          />
          <kbd>⌘ K</kbd>
        </label>
        <button className="icon-button notification-button" aria-label="Notifications">
          <Icon name="bell" size={19} /><span className="notification-dot" />
        </button>
        <div className="topbar-avatar avatar avatar-indigo">AM</div>
      </div>
    </header>
  )
}

export default Topbar
