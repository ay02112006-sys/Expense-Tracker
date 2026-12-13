import { useEffect, useState } from 'react'
import { initialData } from '../data/initialData'
import { readBackup } from '../utils/backup'

const key = 'attendance-tracker-v1'

// Read saved records once, before the first render.
function loadData() {
  try {
    const saved = localStorage.getItem(key)
    return saved === null ? initialData : readBackup(saved)
  } catch {
    return null
  }
}

export default function useLocalStorage() {
  const [data, setData] = useState(loadData)
  const [error, setError] = useState('')

  // Leave an unreadable backup untouched until the user decides to start over.
  useEffect(() => {
    if (!data) return
    try {
      localStorage.setItem(key, JSON.stringify(data))
      setError('')
    } catch {
      setError('Unable to save changes in this browser. Export a backup before leaving.')
    }
  }, [data])

  return { data, setData, error }
}
