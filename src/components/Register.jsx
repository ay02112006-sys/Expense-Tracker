import { useState } from 'react'
import { classesOn, changeMark } from '../utils/attendance'
import { days, displayDate, displayTime, dateKey, shiftDay, monday } from '../utils/dates'
import AttendanceMarker from './AttendanceMarker'
import ClassForm from './ClassForm'
import Icon from './Icon'

// Let a student move around the selected week without opening the calendar.
function WeekStrip({ date, setDate, records }) {
  const first = monday(date)
  const today = dateKey()
  return (
    <>
      <div className="row week-title">
        <button className="icon" aria-label="Previous week" onClick={() => setDate(shiftDay(date, -7))}><Icon name="left" /></button>
        <strong>{displayDate(date, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}</strong>
        <button className="icon" aria-label="Next week" onClick={() => setDate(shiftDay(date, 7))}><Icon name="right" /></button>
      </div>
      <div className="week">
        {days.map((day, index) => {
          const key = shiftDay(first, index)
          const marked = records.some(item => item.date === key)
          return (
            <button key={day} className={key === today ? 'today' : ''} aria-label={displayDate(key)}
              aria-pressed={date === key} onClick={() => setDate(key)}>
              {day.slice(0, 3)}<b>{Number(key.slice(-2))}</b>
              {marked && <span className="pip" />}
            </button>
          )
        })}
      </div>
    </>
  )
}

export default function Register({ data, update, date, setDate, goTo, showWeek = false }) {
  const [adding, setAdding] = useState(false)
  const { subjects, records, timetable } = data
  const classes = classesOn(date, timetable, records)

  // Clearing a scheduled class returns it to its unmarked state.
  function mark(item, status) {
    update({ records: changeMark(records, date, item, status) })
  }

  return (
    <section className="panel register">
      <div className="row">
        <h2>{showWeek ? 'Daily register' : displayDate(date)}</h2>
        {showWeek && date !== dateKey() && <button className="text-btn" onClick={() => setDate(dateKey())}>Today</button>}
        {date === dateKey() && <span className="today-label">Today</span>}
      </div>
      {showWeek && <WeekStrip date={date} setDate={setDate} records={records} />}
      {!classes.length && (
        <div className="empty">
          <div className="round-icon"><Icon name="Calendar" size={26} /></div>
          <h3>No classes scheduled</h3>
          <p>{subjects.length ? 'Add a class for this day or set up your weekly timetable.' : 'Add a subject to start marking attendance.'}</p>
        </div>
      )}
      {classes.map(item => {
        const subject = subjects.find(subject => subject.id === item.subjectId)
        return (
          <div className="lecture" key={item.start}>
            <div className="row">
              <h3><span className="dot" style={{ background: subject.color }} />{subject.name}</h3>
              <span className="time">{displayTime(item.start)}</span>
              {item.status && (
                <button className="icon" aria-label={'Clear mark for ' + subject.name}
                  title="Clear mark" onClick={() => mark(item, null)}><Icon name="absent" size={16} /></button>
              )}
            </div>
            <AttendanceMarker status={item.status} onChange={status => mark(item, status)} />
          </div>
        )
      })}
      {subjects.length > 0 ? (
        <div className="row register-actions">
          <button className="text-btn" onClick={() => goTo('Timetable')}>Edit timetable <Icon name="right" size={16} /></button>
          <button className="secondary" onClick={() => setAdding(true)}><Icon name="plus" />Add class</button>
        </div>
      ) : !showWeek && <button className="secondary" onClick={() => goTo('Dashboard')}>Go to dashboard</button>}
      {adding && <ClassForm data={data} date={date} setDate={setDate} update={update} onClose={() => setAdding(false)} />}
    </section>
  )
}
