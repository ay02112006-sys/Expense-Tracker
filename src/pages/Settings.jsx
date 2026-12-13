import { useState } from 'react'
import DataBackup from '../components/DataBackup'
import { validTarget } from '../data/initialData'

// Keep edits local until the student saves a valid percentage.
function TargetForm({ target, update }) {
  const [value, setValue] = useState(String(target))
  const [saved, setSaved] = useState(false)

  function saveTarget(event) {
    event.preventDefault()
    if (!validTarget(Number(value))) return
    update({ target: Number(value) })
    setSaved(true)
  }

  return (
    <section className="panel setting">
      <h2>Attendance target</h2>
      <p>Choose a whole number from 1 to 100. This applies to every subject.</p>
      <form onSubmit={saveTarget}>
        <label>Target percentage
          <input type="number" min="1" max="100" required step="1" value={value}
            onChange={event => { setValue(event.target.value); setSaved(false) }} />
        </label>
        <button className="primary">Save target</button>
      </form>
      {saved && <p role="status" className="success">Target saved at {target}%.</p>}
      <ul className="rules">
        <li><b className="safe">Safe</b> At least 5 percentage points above target.</li>
        <li><b className="borderline">Borderline</b> At target or less than 5 points above.</li>
        <li><b className="danger">Danger</b> Below target.</li>
      </ul>
    </section>
  )
}

export default function Settings({ data, update, toggleTheme, onImport }) {
  const [revision, setRevision] = useState(0)

  // Reset any unsaved target input after a successful import.
  function restore(backup) {
    onImport(backup)
    setRevision(revision + 1)
  }

  return (
    <>
      <div className="page-title"><h1>Settings</h1><p>Set your attendance goal and manage your data.</p></div>
      <div className="columns">
        <TargetForm key={revision} target={data.target} update={update} />
        <div className="stack">
          <section className="panel setting row">
            <h2>Dark mode</h2>
            <button className="switch" role="switch" aria-label="Dark mode" aria-checked={data.theme === 'dark'}
              onClick={toggleTheme}><span /></button>
          </section>
          <DataBackup data={data} onImport={restore} />
        </div>
      </div>
    </>
  )
}
