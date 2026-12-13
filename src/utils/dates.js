export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

// Use local dates so midnight in India stays on the correct day.
export function dateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return [String(date.getFullYear()).padStart(4, '0'), month, day].join('-')
}

export function toDate(key) {
  return new Date(key + 'T12:00:00')
}

export function shiftDay(key, amount) {
  const date = toDate(key)
  date.setDate(date.getDate() + amount)
  return dateKey(date)
}

export function shiftMonth(key, amount) {
  const date = toDate(key)
  date.setMonth(date.getMonth() + amount, 1)
  return dateKey(date)
}

// Number weekdays from Monday (0) to Sunday (6).
export function weekday(key) {
  return (toDate(key).getDay() + 6) % 7
}

export function monday(key) {
  return shiftDay(key, -weekday(key))
}

export function displayDate(key, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return toDate(key).toLocaleDateString('en-GB', options)
}

export function displayTime(time) {
  const [hour, minute] = time.split(':')
  return (Number(hour) % 12 || 12) + ':' + minute + (hour < 12 ? ' am' : ' pm')
}

// Reject impossible dates and times in backups.
export function validDate(key) {
  return typeof key === 'string' && /^[1-9]\d{3}-\d{2}-\d{2}$/.test(key) && dateKey(toDate(key)) === key
}

export function validTime(time) {
  return typeof time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time)
}

// Adjacent slots are fine when one ends as the next begins.
export function overlaps(slot, other) {
  return slot.day === other.day && slot.start < other.end && other.start < slot.end
}
