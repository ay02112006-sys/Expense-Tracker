import { useState } from 'react'
import { days, overlaps } from '../utils/dates'
import { newId } from '../data/initialData'
import Dialog from './Dialog'

export default function SlotForm({ subjects, timetable, slot, update, onClose }) {
  const [subjectId, setSubjectId] = useState(slot.subjectId ?? subjects[0].id)
  const [day, setDay] = useState(slot.day)
  const [start, setStart] = useState(slot.start ?? '09:00')
  const [end, setEnd] = useState(slot.end ?? '10:00')
  const [error, setError] = useState('')

  // Check against every other slot before saving.
  function saveSlot(event) {
    event.preventDefault()
    if (start >= end) return setError('End time must be after start time.')
    const others = timetable.filter(item => item.id !== slot.id)
    const next = { id: slot.id ?? newId(), subjectId, day, start, end }
    if (others.some(item => overlaps(next, item))) {
      return setError('This time overlaps another class on ' + days[day] + '.')
    }
    update({ timetable: [...others, next] })
    onClose()
  }

  return (
    <Dialog title={slot.id ? 'Edit slot' : 'Add slot'} onClose={onClose}>
      <form onSubmit={saveSlot}>
        <label>Subject
          <select value={subjectId} onChange={event => setSubjectId(event.target.value)}>
            {subjects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <label>Day
          <select value={day} onChange={event => setDay(Number(event.target.value))}>
            {days.map((name, i) => <option key={name} value={i}>{name}</option>)}
          </select>
        </label>
        <div className="pair">
          <label>Start time<input required type="time" value={start} onChange={event => setStart(event.target.value)} /></label>
          <label>End time<input required type="time" value={end} onChange={event => setEnd(event.target.value)} /></label>
        </div>
        {error && <p role="alert" className="error">{error}</p>}
        <div className="actions">
          <button type="button" className="secondary" onClick={onClose}>Cancel</button>
          <button className="primary">Save slot</button>
        </div>
      </form>
    </Dialog>
  )
}
