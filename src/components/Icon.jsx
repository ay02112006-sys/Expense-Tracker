// Share a small set of line icons across the five screens.
const paths = {
  Dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  Timetable: 'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1 M3 9h18M3 14h18M10 9v11',
  Calendar: 'M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3z M7 3v4m10-4v4M3 10h18M8 15h1m5 0h1',
  Trends: 'M3 4v16h18M7 15l4-5 4 3 6-8m-5 0h5v5',
  Settings: 'M10 2h4l.7 2.5 2.1 1.2 2.5-.6 2 3.5-1.8 1.9v3l1.8 1.9-2 3.5-2.5-.6-2.1 1.2L14 22h-4l-.7-2.5-2.1-1.2-2.5.6-2-3.5 1.8-1.9v-3L2.7 8.6l2-3.5 2.5.6 2.1-1.2z M15.3 12a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0',
  plus: 'M12 5v14M5 12h14',
  edit: 'M14 6l4 4M4 16 16.5 3.5a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L8 20l-5 1z',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  moon: 'M21 14a9.4 9.4 0 0 1-11-11A9.3 9.3 0 1 0 21 14z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  left: 'm15 6-6 6 6 6',
  right: 'm9 6 6 6-6 6',
  present: 'm4 12 5 5L20 6',
  absent: 'M6 6l12 12M18 6 6 18',
  cancelled: 'M5 12h14',
  target: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  book: 'M5 5a2 2 0 0 1 2-2h12v18H7a2 2 0 0 1-2-2zM5 19a2 2 0 0 1 2-2h12M9 3v14',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  upload: 'M12 15V3m-5 5 5-5 5 5M4 16v5h16v-5',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.3',
}

export default function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
