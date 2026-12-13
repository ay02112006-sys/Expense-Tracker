import { useState } from 'react'
import { dateKey, days, displayTime, weekday } from '../utils/dates'
import Icon from '../components/Icon'
import SlotForm from '../components/SlotForm'
import SubjectForm from '../components/SubjectForm'

export default function Timetable({ data, update }) {
  const [slot, setSlot] = useState(null)
  const [addingSubject, setAddingSubject] = useState(false)
  const { timetable, subjects } = data
  const today = weekday(dateKey())

  // A schedule change should never erase a past attendance record.
  function removeSlot(id) {
    if (window.confirm('Remove this weekly slot? Your marked classes will be kept.')) {
      update({ timetable: timetable.filter(item => item.id !== id) })
    }
  }

  // Show the classes for each weekday in time order.
  function daySlots(day) {
    return timetable.filter(item => item.day === day).sort((a, b) => a.start.localeCompare(b.start))
  }

  return (
    <>
      <div className="page-title row">
        <div>
          <h1>Timetable</h1>
          <p>Classes repeat every week. Only marked classes affect attendance.</p>
        </div>
        {subjects.length > 0 && (
          <button className="primary" onClick={() => setSlot({ day: today })}><Icon name="plus" />Add slot</button>
        )}
      </div>

      {!subjects.length ? (
        <div className="empty panel">
          <div className="round-icon"><Icon name="Timetable" size={26} /></div>
          <h2>No subjects yet</h2>
          <p>Add your first subject to schedule weekly classes.</p>
          <button className="primary" onClick={() => setAddingSubject(true)}><Icon name="plus" />Add subject</button>
        </div>
      ) : (
        <div className="schedule">
          {days.map((day, index) => {
            const slots = daySlots(index)
            return (
              <section className="panel day" key={day}>
                <div className="row">
                  <h2>{day}</h2>
                  {index === today && <span className="today-label">Today</span>}
                  <button className="icon" onClick={() => setSlot({ day: index })} aria-label={'Add slot on ' + day}>
                    <Icon name="plus" />
                  </button>
                </div>
                {!slots.length && <p>No classes</p>}
                {slots.map(item => {
                  const subject = subjects.find(subject => subject.id === item.subjectId)
                  return (
                    <div className="slot row" key={item.id}>
                      <div style={{ borderColor: subject.color }}>
                        <h3>{subject.name}</h3>
                        <p>{displayTime(item.start)} – {displayTime(item.end)}</p>
                      </div>
                      <div className="tools">
                        <button className="icon" aria-label={'Edit slot for ' + subject.name} onClick={() => setSlot(item)}>
                          <Icon name="edit" size={16} />
                        </button>
                        <button className="icon remove" aria-label={'Remove slot for ' + subject.name} onClick={() => removeSlot(item.id)}>
                          <Icon name="trash" size={16} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </section>
            )
          })}
        </div>
      )}
      {slot && <SlotForm subjects={subjects} timetable={timetable} update={update} slot={slot} onClose={() => setSlot(null)} />}
      {addingSubject && <SubjectForm subjects={subjects} onSave={subject => update({ subjects: [subject] })}
        onClose={() => setAddingSubject(false)} />}
    </>
  )
}
