// Start with a blank register on the first visit.
export const initialData = {
  version: 1,
  target: 75,
  theme: 'light',
  subjects: [],
  timetable: [],
  records: [],
}

export const colors = ['#6657db', '#0c9488', '#2876d8', '#e38719', '#ce4778', '#76a32f']
export const statuses = ['present', 'absent', 'cancelled']

// Use the same name rules in the form and in imported backups.
export function validName(name) {
  return typeof name === 'string' && name.trim() === name && name.length > 0 && name.length <= 60
}

export function validTarget(value) {
  return Number.isInteger(value) && value >= 1 && value <= 100
}

export function newId() {
  return crypto.randomUUID?.() ?? Date.now().toString(36)
}
