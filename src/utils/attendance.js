import { weekday } from './dates.js'

// Count only marked classes that were not cancelled.
export function countClasses(records) {
  const present = records.filter(item => item.status === 'present').length
  const absent = records.filter(item => item.status === 'absent').length
  const total = present + absent
  return { present, absent, total, percent: total ? present * 100 / total : null }
}

// Keep a rate just below the target from rounding up to it on screen.
export function formatPercent(percent) {
  if (percent === null) return '—'
  const rounded = Math.round(percent * 10) / 10
  if (Number.isInteger(rounded) && rounded > percent) {
    return Math.floor(percent * 10) / 10 + '%'
  }
  return rounded + '%'
}

// Use whole numbers for the comparisons so rounding never changes the advice.
export function calculateBunk(present, total, target) {
  if (!total || target < 1 || target > 100) return { status: 'unmarked' }

  const margin = present * 100 - target * total
  if (margin >= 0) {
    return {
      status: margin >= 5 * total ? 'safe' : 'borderline',
      skip: Math.floor(margin / target),
    }
  }

  // A missed class makes a perfect record impossible.
  if (target === 100) return { status: 'danger', needed: null }
  return { status: 'danger', needed: Math.ceil(-margin / (100 - target)) }
}

// One date and start time identify one class, even after a timetable edit.
export function classesOn(date, timetable, records) {
  const day = weekday(date)
  const marked = records.filter(record => record.date === date)
  const pending = timetable.filter(slot =>
    slot.day === day && !marked.some(record => record.start === slot.start)
  )
  return [...pending, ...marked].sort((a, b) => a.start.localeCompare(b.start))
}

// An existing mark can be changed or cleared without duplicating it.
export function changeMark(records, date, item, status) {
  const others = records.filter(record => record.date !== date || record.start !== item.start)
  if (!status) return others
  return [...others, { date, start: item.start, subjectId: item.subjectId, status }]
}
