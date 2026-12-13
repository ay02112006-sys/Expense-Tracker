import { useState } from 'react'
import { colors, validName, newId } from '../data/initialData'
import Dialog from './Dialog'
import Icon from './Icon'

export default function SubjectForm({ subjects, subject, onSave, onClose }) {
  const [name, setName] = useState(subject?.name ?? '')
  const [color, setColor] = useState(subject?.color ?? colors[subjects.length % colors.length])
  const [error, setError] = useState('')

  // Keep the same ID when editing so existing records still match.
  function saveSubject(event) {
    event.preventDefault()
    const cleanName = name.trim()
    if (!validName(cleanName)) return setError('Enter a subject name.')
    const taken = subjects.some(item =>
      item.id !== subject?.id && item.name.toLowerCase() === cleanName.toLowerCase()
    )
    if (taken) return setError('You already have a subject with this name.')

    onSave({ id: subject?.id ?? newId(), name: cleanName, color })
    onClose()
  }

  return (
    <Dialog title={subject ? 'Edit subject' : 'Add subject'} onClose={onClose}>
      <form onSubmit={saveSubject}>
        <label>Subject name
          <input required maxLength={60} placeholder="e.g. Data Structures" value={name}
            onChange={event => setName(event.target.value)} />
        </label>
        <fieldset>
          <legend>Subject color</legend>
          <div className="swatches">
            {colors.map(value => (
              <button key={value} type="button" aria-label={'Use color ' + value}
                aria-pressed={color === value} style={{ backgroundColor: value }}
                onClick={() => setColor(value)}>
                {color === value && <Icon name="present" />}
              </button>
            ))}
            <input type="color" aria-label="Custom color" value={color} onChange={event => setColor(event.target.value)} />
          </div>
        </fieldset>
        {error && <p role="alert" className="error">{error}</p>}
        <div className="actions">
          <button type="button" className="secondary" onClick={onClose}>Cancel</button>
          <button className="primary">{subject ? 'Save changes' : 'Add subject'}</button>
        </div>
      </form>
    </Dialog>
  )
}
