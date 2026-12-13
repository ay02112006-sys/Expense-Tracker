import { useRef, useState } from 'react'
import { downloadBackup, readBackup } from '../utils/backup'
import Icon from './Icon'

export default function DataBackup({ data, onImport }) {
  const fileInput = useRef(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  // Read and validate the file before asking to replace saved data.
  async function importFile(event) {
    const file = event.target.files[0]
    if (!file) return
    event.target.value = ''
    setMessage('')
    setError('')
    try {
      const backup = readBackup(await file.text())
      const summary = `${backup.subjects.length} subjects and ${backup.records.length} attendance records`
      if (!window.confirm(`Replace all your current data and settings with ${summary} from this backup?`)) return
      onImport(backup)
      setMessage('Backup imported successfully.')
    } catch (err) {
      setError(err.message + ' Your existing data is unchanged.')
    }
  }

  return (
    <section className="panel setting">
      <h2>Data backup</h2>
      <p>Your data stays in this browser. Export a copy before clearing storage or changing devices.</p>
      <div className="backup-buttons">
        <button className="secondary" onClick={() => downloadBackup(data)}><Icon name="download" />Export JSON</button>
        <button className="secondary" onClick={() => fileInput.current.click()}><Icon name="upload" />Import JSON</button>
        <input hidden ref={fileInput} type="file" accept=".json,application/json" onChange={importFile} />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {message && <p className="success" role="status">{message}</p>}
    </section>
  )
}
