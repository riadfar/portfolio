import {
  siAndroid,
  siDart,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siJira,
  siKotlin,
  siNodedotjs,
  siPostgresql,
  siReact,
  siSocketdotio,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'

// Flutter at the centre; each ring outward is one step further from the mobile core.
// radius is a percentage of the box; seconds is one full turn; offset staggers the rings.
export const RINGS: {
  radius: number
  seconds: number
  offset: number
  icons: SimpleIcon[]
}[] = [
  {
    radius: 25,
    seconds: 60,
    offset: -90,
    icons: [siDart, siKotlin, siAndroid],
  },
  {
    radius: 37.5,
    seconds: 90,
    offset: -45,
    icons: [siFirebase, siSocketdotio, siTypescript, siReact],
  },
  {
    radius: 49,
    seconds: 130,
    offset: -10,
    icons: [siNodedotjs, siPostgresql, siGit, siJira, siFigma],
  },
]

const names = [siFlutter, ...RINGS.flatMap((r) => r.icons)].map((i) => i.title)

// Decorative summary of the core stack; the grouped lists beside it carry the full detail.
// Rings turn slowly in alternating directions, icons counter-turn to stay upright, hover pauses it all.
export function TechOrbit({ className = '' }: { className?: string }) {
  return (
    // A turning ring's box grows past the layout (a rotated square), so the frame clips it; p-5 keeps the edge chips whole.
    <div role="img" aria-label={`Core stack: ${names.join(', ')}`} className={`tech-orbit overflow-hidden p-5 ${className}`}>
      <div className="relative aspect-square w-full">
        <div
          aria-hidden="true"
          className="absolute inset-[30%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--color-accent)_22%,transparent),transparent)]"
        />
        {RINGS.map((ring, r) => (
          <div
            key={ring.radius}
            className="orbit-spin absolute rounded-full border border-dashed border-muted/25"
            style={{
              inset: `${50 - ring.radius}%`,
              animationDuration: `${ring.seconds}s`,
              animationDirection: r % 2 ? 'reverse' : 'normal',
            }}
          >
            {ring.icons.map((icon, i) => {
              const a = ((ring.offset + (i * 360) / ring.icons.length) * Math.PI) / 180
              return (
                <div
                  key={icon.slug}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${50 + 50 * Math.cos(a)}%`,
                    top: `${50 + 50 * Math.sin(a)}%`,
                  }}
                >
                  <div
                    className="orbit-spin"
                    style={{
                      animationDuration: `${ring.seconds}s`,
                      animationDirection: r % 2 ? 'normal' : 'reverse',
                    }}
                  >
                    <Chip icon={icon} />
                  </div>
                </div>
              )
            })}
          </div>
        ))}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Chip icon={siFlutter} lead />
        </div>
      </div>
    </div>
  )
}

function Chip({ icon, lead = false }: { icon: SimpleIcon; lead?: boolean }) {
  return (
    <span
      title={icon.title}
      className={`grid place-items-center rounded-full border bg-surface transition-colors duration-200 ${
        lead
          ? 'size-16 border-accent/60 text-accent shadow-[0_0_32px_-6px_var(--color-accent)]'
          : 'size-9 border-line text-muted hover:border-muted/60 hover:text-fg'
      }`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className={lead ? 'size-7' : 'size-[1.125rem]'} fill="currentColor">
        <path d={icon.path} />
      </svg>
    </span>
  )
}
