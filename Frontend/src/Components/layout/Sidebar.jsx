import Icon from '../ui/Icon'

const navigation = [
  { label: 'Overview', icon: 'grid' },
  { label: 'Visitors', icon: 'users' },
  { label: 'Pass history', icon: 'clock' },
  { label: 'Reports', icon: 'chart' },
]

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onNavigate('Overview') }}>
        <span className="brand-mark"><Icon name="shield" size={21} /></span>
        <span className="brand-name">gate<span>house</span></span>
      </a>

      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <button
            className={`nav-item ${activePage === item.label ? 'active' : ''}`}
            key={item.label}
            onClick={() => onNavigate(item.label)}
          >
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
            {item.label === 'Visitors' && <span className="nav-count">8</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-spacer" />
      <div className="sidebar-help">
        <div className="help-icon"><Icon name="shield" size={17} /></div>
        <strong>Your office is secure</strong>
        <p>All visitor passes are monitored in real time.</p>
        <a href="#" onClick={(event) => event.preventDefault()}>View security guide <span>↗</span></a>
      </div>
      <button className="nav-item settings-link" onClick={() => onNavigate('Settings')}>
        <Icon name="settings" size={18} /><span>Settings</span>
      </button>
      <div className="profile">
        <div className="avatar avatar-indigo">AM</div>
        <div className="profile-copy"><strong>Alex Morgan</strong><span>Office admin</span></div>
        <button className="icon-button profile-more" aria-label="Profile options"><Icon name="more" /></button>
      </div>
    </aside>
  )
}

export default Sidebar
