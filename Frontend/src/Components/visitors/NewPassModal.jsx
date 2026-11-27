import { useState } from 'react'
import Icon from '../ui/Icon'

function NewPassModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    host: '',
    date: '',
    time: '',
  })

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const initials = form.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    const visitDate = new Date(`${form.date}T00:00:00`)
    onSubmit({
      ...form,
      initials,
      avatarTone: 'avatar-sky',
      passId: `VP-${String(Date.now()).slice(-5)}`,
      date: visitDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: form.time,
      status: 'Pending',
    })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section aria-labelledby="modal-title" aria-modal="true" className="pass-modal" role="dialog">
        <div className="modal-heading">
          <div><div className="modal-icon"><Icon name="users" size={19} /></div><h2 id="modal-title">Create a visitor pass</h2><p>Send a pass request to your visitor.</p></div>
          <button className="icon-button" onClick={onClose} aria-label="Close dialog"><Icon name="close" /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <label className="form-field">Visitor name<input autoFocus name="name" onChange={updateField} placeholder="e.g. Jamie Lee" required value={form.name} /></label>
          <label className="form-field">Company<input name="company" onChange={updateField} placeholder="Company or organization" required value={form.company} /></label>
          <label className="form-field">Email address<input name="email" onChange={updateField} placeholder="name@company.com" required type="email" value={form.email} /></label>
          <label className="form-field">Meeting with<input name="host" onChange={updateField} placeholder="Host name" required value={form.host} /></label>
          <div className="form-row">
            <label className="form-field">Visit date<input name="date" onChange={updateField} required type="date" value={form.date} /></label>
            <label className="form-field">Arrival time<input name="time" onChange={updateField} required type="time" value={form.time} /></label>
          </div>
          <div className="modal-actions"><button className="button button-outline" onClick={onClose} type="button">Cancel</button><button className="button button-primary" type="submit"><Icon name="plus" size={16} /> Create pass</button></div>
        </form>
      </section>
    </div>
  )
}

export default NewPassModal
