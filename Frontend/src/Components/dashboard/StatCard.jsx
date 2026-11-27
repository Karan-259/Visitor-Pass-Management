import Icon from '../ui/Icon'

function StatCard({ label, value, change, icon, tone }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span>{label}</span>
        <span className={`stat-icon ${tone}`}><Icon name={icon} size={18} /></span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot"><span className="trend"><Icon name="arrow" size={13} /> {change}</span><span>vs. last week</span></div>
    </article>
  )
}

export default StatCard
