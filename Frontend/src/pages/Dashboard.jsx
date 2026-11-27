import Icon from '../components/ui/Icon'
import StatCard from '../components/dashboard/StatCard'
import VisitorTable from '../components/visitors/VisitorTable'

function Dashboard({ page, visitors, onNewPass }) {
  const isOverview = page === 'Overview'
  const pageCopy = {
    Overview: ['Good morning, Alex', 'Here’s what’s happening at your office today.'],
    Visitors: ['Visitors', 'Manage your guests and their access passes.'],
    'Pass history': ['Pass history', 'Review recent arrivals and completed visits.'],
    Reports: ['Reports', 'A snapshot of visitor activity at your office.'],
    Settings: ['Settings', 'Manage your visitor management workspace.'],
  }
  const [title, subtitle] = pageCopy[page] || pageCopy.Overview

  return (
    <main className="page-content">
      <div className="welcome-row">
        <div><div className="eyebrow"><span className="live-dot" /> THURSDAY, NOVEMBER 27, 2025</div><h1>{title}<span className="wave">✦</span></h1><p>{subtitle}</p></div>
        <button className="button button-primary new-pass-button" onClick={onNewPass}><Icon name="plus" size={17} /> New visitor pass</button>
      </div>

      {isOverview && (
        <>
          <section className="stats-grid" aria-label="Visitor statistics">
            <StatCard label="Visitors today" value="24" change="+12.5%" icon="users" tone="tone-violet" />
            <StatCard label="Currently inside" value="08" change="+2.4%" icon="grid" tone="tone-blue" />
            <StatCard label="Expected today" value="12" change="+8.2%" icon="calendar" tone="tone-orange" />
            <StatCard label="Passes this month" value="186" change="+16.8%" icon="shield" tone="tone-green" />
          </section>
          <section className="insight-row">
            <div className="insight-card">
              <div className="insight-copy"><span className="insight-label">VISITOR ACTIVITY</span><h2>More guests, less waiting.</h2><p>Visitor arrivals are up <strong>12.5%</strong> compared to last week.</p></div>
              <div className="activity-chart" aria-label="Visitor activity increased across the week">
                {[35, 52, 43, 69, 48, 82, 61, 93, 72, 58, 78, 100].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
              </div>
              <div className="chart-labels"><span>Mon</span><span>Wed</span><span>Fri</span><span>Today</span></div>
            </div>
            <div className="today-card">
              <div className="today-heading"><div><span className="insight-label">UP NEXT</span><h2>Today at a glance</h2></div><span className="today-date">NOV 27</span></div>
              <div className="today-summary"><div className="summary-icon"><Icon name="clock" size={17} /></div><div><strong>12 expected visitors</strong><span>Next arrival in 24 minutes</span></div></div>
              <div className="arrival-line"><span className="arrival-time">11:00</span><span className="arrival-dot" /><span><strong>Marcus Johnson</strong><small>Meeting with David Park</small></span></div>
              <div className="arrival-line"><span className="arrival-time">11:30</span><span className="arrival-dot muted" /><span><strong>Claire Bennett</strong><small>Meeting with Alex Morgan</small></span></div>
            </div>
          </section>
        </>
      )}

      <VisitorTable visitors={visitors} onNewPass={onNewPass} />
      <footer className="page-footer"><span><span className="footer-lock"><Icon name="shield" size={13} /></span> Your visitor data is encrypted and secure</span><span>Need help? <a href="#" onClick={(event) => event.preventDefault()}>Contact support</a></span></footer>
    </main>
  )
}

export default Dashboard
