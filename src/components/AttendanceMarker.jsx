import { statuses } from '../data/initialData'
import Icon from './Icon'

// Use the same three choices for scheduled classes and extra lectures.
export default function AttendanceMarker({ status, onChange }) {
  return (
    <div className="choices" role="group" aria-label="Attendance status">
      {statuses.map(value => (
        <button key={value} type="button" className={value} aria-pressed={status === value}
          onClick={() => onChange(value)}>
          <Icon name={value} size={16} />{value[0].toUpperCase() + value.slice(1)}
        </button>
      ))}
    </div>
  )
}
