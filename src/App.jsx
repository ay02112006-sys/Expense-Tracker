import { useEffect, useState } from 'react'
import Dashboard from './pages/Dashboard'
import Timetable from './pages/Timetable'
import Calendar from './pages/Calendar'
import Trends from './pages/Trends'
import Settings from './pages/Settings'
import Icon from './components/Icon'
import useLocalStorage from './hooks/useLocalStorage'
import { initialData } from './data/initialData'
import { dateKey } from './utils/dates'

const pages = ['Dashboard', 'Timetable', 'Calendar', 'Trends', 'Settings']

export default function App() {
  const { data, setData, error } = useLocalStorage()
  const [page, setPage] = useState('Dashboard')
  const [date, setDate] = useState(dateKey)
  const dark = data?.theme === 'dark'

  // Apply the chosen theme to the entire document, including dialogs.
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  // Pages send only the parts of the tracker they changed.
  function update(changes) {
    setData(current => ({ ...current, ...changes }))
  }

  function goTo(name) {
    setPage(name)
    window.scrollTo(0, 0)
  }

  function toggleTheme() {
    update({ theme: dark ? 'light' : 'dark' })
  }

  // Ask before replacing local data if it could not be read.
  if (!data) {
    return (
      <main className="wrap">
        <h1>Saved data unavailable</h1>
        <p>Check your browser’s storage permissions and reload. Starting over replaces unreadable data.</p>
        <button className="primary" onClick={() => {
          if (window.confirm('Replace saved data with an empty tracker?')) setData(initialData)
        }}>Start over</button>
      </main>
    )
  }

  return (
    <>
      <header className="topbar">
        <div className="wrap row">
          <button className="brand" onClick={() => goTo('Dashboard')}>
            <span className="logo"><Icon name="present" size={22} /></span>
            Attendance Tracker
          </button>
          <nav aria-label="Main">
            {pages.map(name => (
              <button key={name} onClick={() => goTo(name)} aria-current={page === name ? 'page' : undefined}>
                <Icon name={name} size={19} />{name}
              </button>
            ))}
          </nav>
          <button className="icon mode" onClick={toggleTheme} aria-label={dark ? 'Use light mode' : 'Use dark mode'}>
            <Icon name={dark ? 'sun' : 'moon'} size={20} />
          </button>
        </div>
      </header>
      <main className="wrap">
        {error && <p className="error" role="alert">{error}</p>}
        {page === 'Dashboard' && <Dashboard data={data} update={update} date={date} setDate={setDate} goTo={goTo} />}
        {page === 'Timetable' && <Timetable data={data} update={update} />}
        {page === 'Calendar' && <Calendar data={data} update={update} date={date} setDate={setDate} goTo={goTo} />}
        {page === 'Trends' && <Trends data={data} />}
        {page === 'Settings' && <Settings data={data} update={update} toggleTheme={toggleTheme} onImport={setData} />}
      </main>
    </>
  )
}
