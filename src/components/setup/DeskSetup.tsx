import { CodeScreen } from './CodeScreen'
import { PHONE_SHOTS, useCycle } from './useCycle'

// Flat, hairline desk in the site's tokens: a monitor typing a Bloc test, a phone cycling the real apps,
// and the screen's light falling on the desk. Pure HTML/CSS, no images beyond the app screenshots.
export function DeskSetup() {
  const shot = useCycle(PHONE_SHOTS.length)
  return (
    <div
      role="img"
      aria-label="Illustration: a desk with a monitor running a passing Flutter test and a phone showing the delivery apps."
      className="relative aspect-[5/4] w-full select-none"
    >
      {/* Screen light on the desk. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[2%] bottom-[2%] h-[34%] bg-[radial-gradient(ellipse_55%_60%_at_44%_30%,color-mix(in_oklch,var(--color-accent)_16%,transparent),transparent)]"
      />
      {/* Desk top: a hairline edge fading into the page. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[16%] h-px bg-gradient-to-r from-transparent via-muted/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[4%] bottom-[2%] h-[14%] bg-gradient-to-b from-surface/80 to-transparent [clip-path:polygon(0_0,100%_0,96%_100%,4%_100%)]"
      />

      {/* Monitor. */}
      <div className="absolute left-[3%] top-[2%] w-[76%]">
        <div className="rounded-xl border border-line bg-surface p-[1.6%] shadow-[0_24px_60px_-30px_var(--color-accent)]">
          <div className="aspect-[16/10] overflow-hidden rounded-md border border-line">
            <CodeScreen />
          </div>
        </div>
        <div aria-hidden="true" className="mx-auto h-[3.2rem] w-[9%] bg-gradient-to-b from-line to-surface" />
        <div aria-hidden="true" className="mx-auto h-1.5 w-[30%] rounded-full border border-line bg-surface" />
      </div>

      {/* Keyboard. */}
      <div
        aria-hidden="true"
        className="absolute bottom-[8%] left-[12%] h-[6%] w-[46%] rounded-md border border-line bg-surface bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-[size:6.6%_34%] bg-center [transform:perspective(400px)_rotateX(38deg)]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[9%] left-[61%] h-[4.5%] w-[4%] rounded-full border border-line bg-surface"
      />

      {/* Phone on a stand. */}
      <div className="absolute bottom-[10%] right-[3%] w-[21%] [transform:rotate(-4deg)]">
        <div className="rounded-[1.1rem] border border-line bg-surface p-[4%] shadow-[0_18px_40px_-24px_var(--color-accent)]">
          <div className="relative aspect-[540/1130] overflow-hidden rounded-[0.85rem] bg-bg">
            {PHONE_SHOTS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                width={540}
                height={1130}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === shot ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="mx-auto -mt-1 h-2 w-[70%] rounded-b-md border border-t-0 border-line bg-surface" />
      </div>
    </div>
  )
}
