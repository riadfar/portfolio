import { ExternalLink, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PLAY_DEMO_EVENT } from '../lib/events'

type Props = {
  embedUrl: string
  viewUrl: string
  poster: { src: string; alt: string; width: number; height: number }
  title: string
  durationLabel: string
}

// Click-to-load: the Drive iframe (and every request to Google) exists only after the visitor asks for it.
export function VideoEmbed({ embedUrl, viewUrl, poster, title, durationLabel }: Props) {
  const [active, setActive] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const frameRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const play = () => setActive(true)
    window.addEventListener(PLAY_DEMO_EVENT, play)
    return () => window.removeEventListener(PLAY_DEMO_EVENT, play)
  }, [])

  // The poster button unmounts on activation, so keyboard users land in the player instead of on <body>.
  useEffect(() => {
    if (active) frameRef.current?.focus({ preventScroll: true })
  }, [active])

  const img = (
    <img
      src={poster.src}
      alt={poster.alt}
      width={poster.width}
      height={poster.height}
      loading="lazy"
      decoding="async"
      className={`size-full object-cover transition-opacity duration-300 ${active ? 'opacity-35' : ''}`}
    />
  )

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-surface">
        {active ? (
          <>
            {img}
            <iframe
              ref={frameRef}
              src={embedUrl}
              title={title}
              allow="autoplay; fullscreen; encrypted-media"
              allowFullScreen
              loading="eager"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setLoaded(true)}
              className={`absolute inset-0 size-full transition-opacity duration-300 focus-visible:-outline-offset-4 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
          </>
        ) : (
          <button
            type="button"
            aria-label={`Play the demo, ${durationLabel}: ${title}`}
            onClick={() => setActive(true)}
            className="group absolute inset-0 cursor-pointer focus-visible:-outline-offset-4"
          >
            {img}
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-bg/30 transition-colors duration-200 group-hover:bg-bg/15">
              <span className="flex size-16 items-center justify-center rounded-full bg-accent text-accent-fg transition-transform duration-200 ease-out group-hover:scale-[1.04] md:size-20">
                <Play aria-hidden className="ml-1 size-6 fill-current md:size-7" />
              </span>
              <span className="rounded-full border border-line bg-bg/85 px-3 py-1 font-mono text-xs text-fg">
                Play the demo · {durationLabel}
              </span>
            </span>
          </button>
        )}
        <p role="status" className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
          {active && !loaded && (
            <span className="rounded-full border border-line bg-bg/85 px-3 py-1 font-mono text-xs text-fg">Loading video…</span>
          )}
        </p>
      </div>
      <a
        href={viewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 rounded-sm text-sm text-muted transition-colors hover:text-fg"
      >
        Open on Google Drive
        <ExternalLink aria-hidden className="size-3.5" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  )
}
