import { useState } from 'react'
import { countClasses, formatPercent } from '../utils/attendance'
import { dateKey, displayDate } from '../utils/dates'
import Icon from '../components/Icon'
import Register from '../components/Register'
import SubjectCard from '../components/SubjectCard'
import SubjectForm from '../components/SubjectForm'
import ClassForm from '../components/ClassForm'

// Count all classes together so bigger subjects have the right weight.
function Summary({ records, target, onSettings }) {
  const { present, total, percent } = countClasses(records)
  return (
    <section className="summary">
      <div className="ring">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="54" />
          <circle cx="60" cy="60" r="54" pathLength="100" strokeDasharray={`${percent ?? 0} 100`} />
        </svg>
        <strong>{formatPercent(percent)}</strong>
      </div>
      <div>
        <h2>Overall attendance</h2>
        <p>{present} of {total} classes attended</p>
        <button onClick={onSettings}><Icon name="target" size={16} />Target {target}%<Icon name="right" size={15} /></button>
      </div>
    </section>
  )
}

export default function Dashboard({ data, update, date, setDate, goTo }) {
  const [form, setForm] = useState(null)
  const [marking, setMarking] = useState(null)
  const { subjects, records, timetable, target } = data

  // Reuse the subject form for new subjects and edits.
  function saveSubject(subject) {
    const next = form.id ? subjects.map(item => item.id === subject.id ? subject : item) : [...subjects, subject]
    update({ subjects: next })
  }

  // Remove related classes and slots only after confirmation.
  function deleteSubject(subject) {
    if (!window.confirm(`Delete ${subject.name} and all its attendance records and timetable slots?`)) return
    update({
      subjects: subjects.filter(item => item.id !== subject.id),
      records: records.filter(item => item.subjectId !== subject.id),
      timetable: timetable.filter(item => item.subjectId !== subject.id),
    })
  }

  return (
    <>
      <div className="page-title row">
        <div>
          <h1>Dashboard</h1>
          <p>{displayDate(dateKey(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>
        <button className="primary" onClick={() => setForm({})}><Icon name="plus" />Add subject</button>
      </div>
      <div className="dashboard">
        <Summary records={records} target={target} onSettings={() => goTo('Settings')} />
        <Register data={data} update={update} date={date} setDate={setDate} goTo={goTo} showWeek />
        <section className="subjects">
          <h2>My subjects <span className="count">{subjects.length}</span></h2>
          {!subjects.length && (
            <div className="empty panel">
              <div className="round-icon"><Icon name="book" size={26} /></div>
              <h3>No subjects yet</h3>
              <p>Add one to track your attendance and see how many classes you can skip.</p>
              <button className="text-btn" onClick={() => setForm({})}><Icon name="plus" />Add your first subject</button>
            </div>
          )}
          {subjects.map(subject => (
            <SubjectCard key={subject.id} subject={subject} target={target}
              records={records.filter(record => record.subjectId === subject.id)}
              onEdit={() => setForm(subject)} onDelete={() => deleteSubject(subject)} onMark={() => setMarking(subject)} />
          ))}
        </section>
      </div>
      {form && <SubjectForm subjects={subjects} subject={form.id ? form : null} onSave={saveSubject} onClose={() => setForm(null)} />}
      {marking && <ClassForm data={data} date={date} subject={marking} update={update}
        setDate={setDate} onClose={() => setMarking(null)} />}
    </>
  )
}
