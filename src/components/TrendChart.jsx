import { useEffect, useRef } from 'react'
import { Chart, LineController, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Filler } from 'chart.js'
import { displayDate } from '../utils/dates'
import { formatPercent } from '../utils/attendance'

// Load only the parts of Chart.js used by the line chart.
Chart.register(LineController, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Filler)

export default function TrendChart({ weeks, target, dark }) {
  const canvas = useRef(null)

  useEffect(() => {
    const ink = dark ? '#b6c9cb' : '#596b76'
    const line = dark ? '#58dfbe' : '#008064'
    const goal = dark ? '#ffc270' : '#b75c00'

    // A missing week stays blank instead of showing 0% attendance.
    const chart = new Chart(canvas.current, {
      type: 'line',
      data: {
        labels: weeks.map(week => displayDate(week.start, { day: 'numeric', month: 'short' })),
        datasets: [
          {
            label: 'Attendance',
            data: weeks.map(week => week.percent),
            borderColor: line,
            pointBackgroundColor: line,
            pointRadius: 4,
            pointHoverRadius: 6,
            backgroundColor: line + '18',
            fill: true,
          },
          {
            label: 'Target',
            data: weeks.map(() => target),
            borderColor: goal,
            borderDash: [6, 5],
            borderWidth: 2,
            pointRadius: 0,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        animation: false,
        interaction: { intersect: false, mode: 'index' },
        scales: {
          y: {
            min: 0, max: 100,
            ticks: { color: ink, stepSize: 25, callback: value => value + '%' },
            grid: { color: ink + '28' },
          },
          x: { ticks: { color: ink, maxRotation: 45 }, grid: { display: false } },
        },
        plugins: {
          tooltip: {
            callbacks: { label: item => item.dataset.label + ': ' + formatPercent(item.parsed.y) },
          },
        },
      },
    })

    // Release the canvas before changing the filter or leaving the page.
    return () => chart.destroy()
  }, [weeks, target, dark])

  return (
    <div className="chart">
      <canvas ref={canvas} role="img" aria-label="Weekly attendance and target. Exact values are in the table below." />
    </div>
  )
}
