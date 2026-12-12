import { useId } from 'react'
import { Arrowhead, svgClass, text } from './svg'

// Sequence diagram, drawn narrow (360 units) so one layout stays legible from 375 px phones up.
// Every label traces to cv/sources/swe.txt:51-52.
const APP = 60
const SRV = 300

export function SocketFlow() {
  const id = useId().replace(/\W/g, '')
  return (
    <svg
      viewBox="0 0 360 352"
      role="img"
      aria-labelledby={`${id}t`}
      aria-describedby={`${id}d`}
      className={svgClass}
    >
      <title id={`${id}t`}>Al Bareq Captain: order commands over Socket.IO with a REST fallback</title>
      <desc id={`${id}d`}>
        The Captain app sends each order command with an ID over Socket.IO and waits for an ack. If no ack arrives
        before the timeout it resends the same ID, which the server drops if it is a duplicate, or falls back to REST
        when the socket is down; on every reconnect it gets a fresh auth token before it resubscribes.
      </desc>
      <defs>
        <Arrowhead id={`${id}a`} className="stroke-accent" />
        <Arrowhead id={`${id}m`} className="stroke-muted" />
      </defs>

      {[APP, SRV].map((x) => (
        <line key={x} x1={x} y1={40} x2={x} y2={348} className="stroke-line" strokeDasharray="3 4" />
      ))}
      <Actor x={APP} label="Captain app" />
      <Actor x={SRV} label="Server" />

      {/* The one highlighted path: the normal round trip over the socket. */}
      <Msg y={82} from={APP} to={SRV} label="order command #id · Socket.IO" marker={`${id}a`} accent />
      <Msg y={116} from={SRV} to={APP} label="ack" marker={`${id}a`} accent />

      <Frame y={136} h={112} tag="no ack before the timeout" />
      <Msg y={180} from={APP} to={SRV} label="resend with the same #id" marker={`${id}m`} />
      <text x={SRV - 6} y={198} textAnchor="end" className={`${text} fill-muted`}>
        server drops a duplicate #id
      </text>
      <Msg y={234} from={APP} to={SRV} label="socket down: REST fallback" marker={`${id}m`} dashed />

      <Frame y={262} h={84} tag="on every reconnect" />
      <Msg y={304} from={APP} to={SRV} label="fresh auth token" marker={`${id}m`} />
      <Msg y={334} from={APP} to={SRV} label="then resubscribe" marker={`${id}m`} />
    </svg>
  )
}

function Actor({ x, label }: { x: number; label: string }) {
  return (
    <g>
      <rect x={x - 50} y={8} width={100} height={32} rx={6} className="fill-surface stroke-line" />
      <text x={x} y={28.5} textAnchor="middle" className={`${text} fill-fg`}>
        {label}
      </text>
    </g>
  )
}

type MsgProps = { y: number; from: number; to: number; label: string; marker: string; accent?: boolean; dashed?: boolean }

function Msg({ y, from, to, label, marker, accent, dashed }: MsgProps) {
  const inset = from < to ? -2 : 2
  return (
    <g>
      <text x={(from + to) / 2} y={y - 7} textAnchor="middle" className={`${text} fill-fg`}>
        {label}
      </text>
      <line
        x1={from}
        y1={y}
        x2={to + inset}
        y2={y}
        markerEnd={`url(#${marker})`}
        strokeDasharray={dashed ? '5 4' : undefined}
        className={accent ? 'stroke-accent' : 'stroke-muted'}
      />
    </g>
  )
}

// A UML-style fragment: hairline box with a tab naming the condition.
function Frame({ y, h, tag }: { y: number; h: number; tag: string }) {
  const tagW = tag.length * 7.8 + 16
  return (
    <g>
      <rect x={20} y={y} width={320} height={h} rx={6} className="stroke-line" />
      <rect x={20} y={y} width={tagW} height={22} rx={6} className="fill-bg stroke-line" />
      <text x={28} y={y + 15} className={`${text} fill-muted`}>
        {tag}
      </text>
    </g>
  )
}
