import { statuses } from '../data/initialData'
import { days, dateKey, weekday, shiftMonth, shiftDay, displayDate, toDate } from '../utils/dates'
import Register from '../components/Register'
import Icon from '../components/Icon'

// Show all the statuses on a mixed day, including cancelled classes.
function CalendarDay({ date, selected, onSelect, records }) {
  const counts = statuses.map(status => ({
    status,
    count: records.filter(item => item.status === status).length,
  })).filter(item => item.count > 0)
  const summary = counts.map(item => item.count + ' ' + item.status).join(', ') || 'No marks'

  return (
    <button aria-label={displayDate(date) + ', ' + summary} aria-pressed={selected}
      className={date === dateKey() ? 'today' : ''} onClick={() => onSelect(date)}>
      {Number(date.slice(-2))}
      <span className="dots">
        {counts.map(item => <i key={item.status} className={item.status} />)}
      </span>
    </button>
  )
}

export default function Calendar({ data, update, date, setDate, goTo }) {
  // Start the first date under its weekday, including in leap years.
  const first = date.slice(0, 7) + '-01'
  const last = shiftDay(shiftMonth(first, 1), -1)
  const dates = Array.from({ length: toDate(last).getDate() }, (_, i) => shiftDay(first, i))

  return (
    <>
      <div className="page-title row">
        <div>
          <h1>Calendar</h1>
          <p>Select a day to review or change its marks.</p>
        </div>
        <button className="secondary" onClick={() => setDate(dateKey())}>Today</button>
      </div>
      <div className="columns">
        <section className="panel month">
          <div className="row">
            <h2>{displayDate(first, { month: 'long', year: 'numeric' })}</h2>
            <div className="tools">
              <button className="icon" aria-label="Previous month" onClick={() => setDate(shiftMonth(date, -1))}><Icon name="left" /></button>
              <button className="icon" aria-label="Next month" onClick={() => setDate(shiftMonth(date, 1))}><Icon name="right" /></button>
            </div>
          </div>
          <div className="grid-month">
            {days.map(day => <b key={day}>{day.slice(0, 3)}</b>)}
            {Array.from({ length: weekday(first) }, (_, i) => <span key={i} />)}
            {dates.map(key => (
              <CalendarDay key={key} date={key} selected={key === date} onSelect={setDate}
                records={data.records.filter(record => record.date === key)} />
            ))}
          </div>
          <div className="legend">
            {statuses.map(status => <span key={status}><i className={status} />{status}</span>)}
          </div>
        </section>
        <Register data={data} update={update} date={date} setDate={setDate} goTo={goTo} />
      </div>
    </>
  )
}
