import { useId } from 'react'
import { Arrowhead, svgClass, text } from './svg'

// Two-column block diagram, drawn narrow (360 units) so one layout stays legible from 375 px phones up.
// Every label traces to cv/sources/swe.txt:57-59 and qa.md:20.
export function TrackingEngine() {
  const id = useId().replace(/\W/g, '')
  return (
    <svg
      viewBox="0 0 360 340"
      role="img"
      aria-labelledby={`${id}t`}
      aria-describedby={`${id}d`}
      className={svgClass}
    >
      <title id={`${id}t`}>Wadily Captain: background location tracking that survives OEM battery managers</title>
      <desc id={`${id}d`}>
        Battery managers on Xiaomi, Samsung and Huawei phones can kill the app. Tracking runs in its own process,
        apart from the UI, through a patched background-service plugin; an AlarmManager watchdog checks it and
        restarts it, and location updates reach the server through sync policies covered by 332 unit tests.
      </desc>
      <defs>
        <Arrowhead id={`${id}a`} className="stroke-accent" />
        <Arrowhead id={`${id}m`} className="stroke-muted" />
      </defs>

      <Box x={12} y={8} w={336} title="OEM battery manager" sub="Xiaomi · Samsung · Huawei" />
      {[90, 270].map((x) => (
        <line key={x} x1={x} y1={56} x2={x} y2={94} strokeDasharray="4 4" markerEnd={`url(#${id}m)`} className="stroke-muted" />
      ))}
      <text x={180} y={79} textAnchor="middle" className={`${text} fill-muted`}>
        can kill
      </text>

      <Box x={12} y={96} title="UI process" sub="may be killed" />
      <Box x={192} y={96} title="Tracking process" sub="patched plugin" />

      <Box x={12} y={196} title="AlarmManager" sub="watchdog" />
      {/* The one highlighted path: the watchdog brings tracking back. */}
      <path d="M168 222H180V122H190" markerEnd={`url(#${id}a)`} className="stroke-accent" strokeWidth={1.25} />
      <text x={90} y={177} textAnchor="middle" className={`${text} fill-fg`}>
        checks · restarts
      </text>

      <line x1={300} y1={148} x2={300} y2={194} markerEnd={`url(#${id}m)`} className="stroke-muted" />
      <Box x={192} y={196} title="Sync policies" sub="332 unit tests" />

      <line x1={270} y1={248} x2={270} y2={294} markerEnd={`url(#${id}m)`} className="stroke-muted" />
      <text x={262} y={275} textAnchor="end" className={`${text} fill-fg`}>
        location updates
      </text>
      <rect x={192} y={296} width={156} height={36} rx={6} className="fill-surface stroke-line" />
      <text x={270} y={318.5} textAnchor="middle" className={`${text} fill-fg`}>
        Server
      </text>
    </svg>
  )
}

function Box({ x, y, w = 156, title, sub }: { x: number; y: number; w?: number; title: string; sub: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={52} rx={6} className="fill-surface stroke-line" />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" className={`${text} fill-fg`}>
        {title}
      </text>
      <text x={x + w / 2} y={y + 39} textAnchor="middle" className={`${text} fill-muted`}>
        {sub}
      </text>
    </g>
  )
}
