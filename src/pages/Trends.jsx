import { useState } from 'react'
import { dateKey, displayDate, monday, shiftDay } from '../utils/dates'
import { countClasses, formatPercent } from '../utils/attendance'
import TrendChart from '../components/TrendChart'
import Icon from '../components/Icon'

export default function Trends({ data }) {
  const [filter, setFilter] = useState('')
  const [offset, setOffset] = useState(0)
  const first = shiftDay(monday(dateKey()), offset - 49)
  const records = data.records.filter(item => !filter || item.subjectId === filter)

  // Group the selected records into eight Monday-to-Sunday weeks.
  const weeks = Array.from({ length: 8 }, (_, i) => {
    const start = shiftDay(first, i * 7)
    const end = shiftDay(start, 6)
    const marks = records.filter(item => item.date >= start && item.date <= end)
    return { start, ...countClasses(marks) }
  })
  const hasClasses = weeks.some(week => week.total > 0)

  return (
    <>
      <div className="page-title row trends-title">
        <div><h1>Trends</h1><p>Weekly attendance, Monday to Sunday.</p></div>
        <select aria-label="Filter by subject" value={filter} onChange={event => setFilter(event.target.value)}>
          <option value="">All subjects</option>
          {data.subjects.map(subject => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
        </select>
      </div>
      <section className="panel trend-panel">
        <div className="row">
          <h2>{displayDate(first)} – {displayDate(shiftDay(first, 55))}</h2>
          <div className="tools">
            <button className="icon" aria-label="Previous eight weeks" onClick={() => setOffset(offset - 56)}><Icon name="left" /></button>
            <button className="icon" aria-label="Next eight weeks" onClick={() => setOffset(offset + 56)}><Icon name="right" /></button>
          </div>
        </div>
        {offset !== 0 && <button className="text-btn" onClick={() => setOffset(0)}>Back to current weeks</button>}
        {hasClasses ? (
          <>
            <div className="legend">
              <span><i className="present" />Attendance</span>
              <span><i className="goal" />Target {data.target}%</span>
            </div>
            <TrendChart weeks={weeks} target={data.target} dark={data.theme === 'dark'} />
            <table>
              <caption>Weekly breakdown</caption>
              <thead>
                <tr><th>Week of</th><th>Present</th><th>Absent</th><th>Rate</th></tr>
              </thead>
              <tbody>
                {weeks.map(week => (
                  <tr key={week.start}>
                    <th scope="row">{displayDate(week.start)}</th>
                    <td>{week.present}</td><td>{week.absent}</td><td>{formatPercent(week.percent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <div className="empty">
            <div className="round-icon"><Icon name="Trends" size={26} /></div>
            <h3>No attendance in these weeks</h3>
            <p>Mark a class present or absent, or choose a different period.</p>
          </div>
        )}
      </section>
    </>
  )
}
