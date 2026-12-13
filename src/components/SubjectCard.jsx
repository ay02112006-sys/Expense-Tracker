import { calculateBunk, countClasses, formatPercent } from '../utils/attendance'
import BunkAdvice from './BunkAdvice'
import Icon from './Icon'

export default function SubjectCard({ subject, records, target, onEdit, onDelete, onMark }) {
  // Derive the card from the current records, including any corrections.
  const { present, total, percent } = countClasses(records)
  const result = calculateBunk(present, total, target)

  return (
    <article className={'panel subject ' + result.status}>
      <div className="row">
        <h3><span className="dot" style={{ background: subject.color }} />{subject.name}</h3>
        <div className="tools">
          <button className="icon" aria-label={'Edit ' + subject.name} onClick={onEdit}><Icon name="edit" size={16} /></button>
          <button className="icon remove" aria-label={'Delete ' + subject.name} onClick={onDelete}><Icon name="trash" size={16} /></button>
        </div>
      </div>
      <div className="score">
        <strong>{formatPercent(percent)}</strong>
        <span className="badge">{total ? result.status : 'No classes'}</span>
        <span>{present}/{total} attended</span>
      </div>
      <div className="bar" aria-hidden="true">
        <span style={{ width: (percent ?? 0) + '%' }} />
        <i style={{ left: target + '%' }} />
      </div>
      <div className="row advice-row">
        <BunkAdvice result={result} />
        <button className="text-btn" onClick={onMark} aria-label={'Mark ' + subject.name}>
          <Icon name="plus" size={16} />Mark
        </button>
      </div>
    </article>
  )
}
