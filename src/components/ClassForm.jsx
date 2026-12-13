import { useState } from 'react'
import { classesOn, changeMark } from '../utils/attendance'
import { validDate } from '../utils/dates'
import AttendanceMarker from './AttendanceMarker'
import Dialog from './Dialog'

// Suggest the first free hour for an extra lecture.
function freeTime(classes) {
  for (let hour = 9; hour < 24; hour++) {
    const time = String(hour).padStart(2, '0') + ':00'
    if (!classes.some(item => item.start === time)) return time
  }
  return '08:00'
}

export default function ClassForm({ data, date, subject, update, setDate, onClose }) {
  const { subjects, records, timetable } = data
  const [subjectId, setSubjectId] = useState(subject?.id ?? subjects[0].id)
  const [day, setDay] = useState(date)
  const [status, setStatus] = useState('present')
  const [error, setError] = useState('')
  const [start, setStart] = useState(() => {
    const classes = classesOn(date, timetable, records)
    const pending = classes.find(item => !item.status && item.subjectId === subject?.id)
    return pending?.start ?? freeTime(classes)
  })

  // Never overwrite a different class when adding a manual mark.
  function saveClass(event) {
    event.preventDefault()
    if (!validDate(day)) return setError('Choose a valid date.')
    const classes = classesOn(day, timetable, records)
    const sameTime = classes.find(item => item.start === start)
    if (sameTime?.status) return setError('Already marked at this time. Choose another time or edit the daily register.')
    if (sameTime && sameTime.subjectId !== subjectId) {
      return setError('A different subject is scheduled at this time.')
    }
    update({ records: changeMark(records, day, { subjectId, start }, status) })
    setDate(day)
    onClose()
  }

  return (
    <Dialog title="Mark attendance" onClose={onClose}>
      <form onSubmit={saveClass}>
        <label>Subject
          <select value={subjectId} onChange={event => setSubjectId(event.target.value)}>
            {subjects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <div className="pair">
          <label>Date<input type="date" required value={day} min="1000-01-01" max="9999-12-31"
            onChange={event => setDay(event.target.value)} /></label>
          <label>Start time<input type="time" required value={start} onChange={event => setStart(event.target.value)} /></label>
        </div>
        <AttendanceMarker status={status} onChange={setStatus} />
        {error && <p role="alert" className="error">{error}</p>}
        <div className="actions">
          <button type="button" className="secondary" onClick={onClose}>Cancel</button>
          <button className="primary">Save attendance</button>
        </div>
      </form>
    </Dialog>
  )
}
