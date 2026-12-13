import { statuses, validName, validTarget } from '../data/initialData'
import { dateKey, validDate, validTime, overlaps } from './dates'

// Download everything needed to restore the tracker on another device.
export function downloadBackup(data) {
  const file = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'attendance-' + dateKey() + '.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function validId(id) {
  return typeof id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(id)
}

// Check the complete backup before replacing anything in the browser.
export function readBackup(text) {
  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('Invalid JSON. Choose a backup exported from this app.')
  }

  if (data?.version !== 1 || !validTarget(data.target) || !['light', 'dark'].includes(data.theme)
    || !Array.isArray(data.subjects) || !Array.isArray(data.timetable) || !Array.isArray(data.records)) {
    throw new Error('The backup format or settings are invalid.')
  }

  // Each subject needs its own ID, name and valid hex color.
  const ids = new Set()
  const names = new Set()
  for (const subject of data.subjects) {
    if (!validId(subject?.id) || ids.has(subject.id) || !validName(subject.name)
      || names.has(subject.name.toLowerCase()) || typeof subject.color !== 'string'
      || !/^#[0-9a-f]{6}$/i.test(subject.color)) {
      throw new Error('Found an invalid or duplicate subject.')
    }
    ids.add(subject.id)
    names.add(subject.name.toLowerCase())
  }

  // Reject slots with missing subjects, invalid times or overlaps.
  const slots = new Set()
  for (const slot of data.timetable) {
    if (!validId(slot?.id) || slots.has(slot.id) || !ids.has(slot.subjectId)
      || !Number.isInteger(slot.day) || slot.day < 0 || slot.day > 6
      || !validTime(slot.start) || !validTime(slot.end) || slot.start >= slot.end) {
      throw new Error('The timetable contains an invalid slot.')
    }
    slots.add(slot.id)
  }

  const sorted = [...data.timetable].sort((a, b) => a.day - b.day || a.start.localeCompare(b.start))
  if (sorted.some((slot, i) => i > 0 && overlaps(slot, sorted[i - 1]))) {
    throw new Error('The timetable contains overlapping slots.')
  }

  // A class can have only one mark at a given date and time.
  const seen = new Set()
  for (const record of data.records) {
    if (!ids.has(record?.subjectId) || !validDate(record.date) || !validTime(record.start)
      || !statuses.includes(record.status)) {
      throw new Error('Found an invalid attendance record.')
    }
    const key = record.date + record.start
    if (seen.has(key)) throw new Error('Found two marks for the same class time.')
    seen.add(key)
  }

  // Keep only the fields used by the app.
  return {
    version: data.version,
    target: data.target,
    theme: data.theme,
    subjects: data.subjects.map(({ id, name, color }) => ({ id, name, color })),
    timetable: data.timetable.map(({ id, subjectId, day, start, end }) => ({ id, subjectId, day, start, end })),
    records: data.records.map(({ subjectId, date, start, status }) => ({ subjectId, date, start, status })),
  }
}
