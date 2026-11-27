import { useMemo, useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import Dashboard from './pages/Dashboard'
import NewPassModal from './components/visitors/NewPassModal'
import { initialVisitors } from './data/visitors'
import './App.css'

function App() {
  const [page, setPage] = useState('Overview')
  const [visitors, setVisitors] = useState(initialVisitors)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const filteredVisitors = useMemo(() => {
    const value = search.trim().toLowerCase()
    if (!value) return visitors
    return visitors.filter((visitor) =>
      [visitor.name, visitor.company, visitor.host, visitor.passId]
        .join(' ')
        .toLowerCase()
        .includes(value),
    )
  }, [search, visitors])

  const addVisitor = (visitor) => {
    setVisitors((current) => [visitor, ...current])
    setIsModalOpen(false)
    setNotice(`Pass request for ${visitor.name} created`)
    window.setTimeout(() => setNotice(''), 3500)
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={page} onNavigate={setPage} />
      <div className="main-shell">
        <Topbar search={search} onSearch={setSearch} />
        <Dashboard
          page={page}
          visitors={filteredVisitors}
          onNewPass={() => setIsModalOpen(true)}
        />
      </div>
      {isModalOpen && (
        <NewPassModal onClose={() => setIsModalOpen(false)} onSubmit={addVisitor} />
      )}
      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  )
}

export default App
