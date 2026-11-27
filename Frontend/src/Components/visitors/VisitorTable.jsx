import { useState } from 'react'
import Icon from '../ui/Icon'

const tabs = ['All visitors', 'Checked in', 'Expected', 'Checked out']

function VisitorTable({ visitors, onNewPass }) {
  const [activeTab, setActiveTab] = useState('All visitors')

  const visibleVisitors = visitors.filter((visitor) => {
    if (activeTab === 'All visitors') return true
    if (activeTab === 'Checked in') return visitor.status === 'Checked in'
    if (activeTab === 'Expected') return visitor.status === 'Expected' || visitor.status === 'Pending'
    return visitor.status === 'Checked out'
  })

  return (
    <section className="panel visitor-panel">
      <div className="panel-heading visitor-heading">
        <div>
          <h2>Recent visitors</h2>
          <p>Keep track of everyone coming in and out.</p>
        </div>
        <button className="button button-outline filter-button"><Icon name="filter" size={16} /> Filter</button>
      </div>
      <div className="table-tabs" role="tablist" aria-label="Filter visitor status">
        {tabs.map((tab) => (
          <button
            aria-selected={activeTab === tab}
            className={`table-tab ${activeTab === tab ? 'selected' : ''}`}
            key={tab}
            onClick={() => setActiveTab(tab)}
            role="tab"
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr><th>VISITOR</th><th>PASS ID</th><th>HOST</th><th>DATE &amp; TIME</th><th>STATUS</th><th><span className="sr-only">Actions</span></th></tr>
          </thead>
          <tbody>
            {visibleVisitors.map((visitor) => (
              <tr key={visitor.passId}>
                <td>
                  <div className="visitor-cell">
                    <div className={`avatar ${visitor.avatarTone}`}>{visitor.initials}</div>
                    <div className="visitor-name"><strong>{visitor.name}</strong><span>{visitor.company}</span></div>
                  </div>
                </td>
                <td className="pass-id">{visitor.passId}</td>
                <td className="host-cell">{visitor.host}</td>
                <td><div className="date-cell"><strong>{visitor.date}</strong><span>{visitor.time}</span></div></td>
                <td><span className={`status-badge status-${visitor.status.toLowerCase().replace(' ', '-')}`}><span />{visitor.status}</span></td>
                <td><button className="icon-button row-more" aria-label={`More options for ${visitor.name}`}><Icon name="more" /></button></td>
              </tr>
            ))}
            {visibleVisitors.length === 0 && (
              <tr><td className="empty-state" colSpan="6">No visitors match this view.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>Showing <strong>{visibleVisitors.length}</strong> of <strong>{visitors.length}</strong> visitors</span>
        <button className="text-button" onClick={onNewPass}>View all visitors <span>→</span></button>
      </div>
    </section>
  )
}

export default VisitorTable
