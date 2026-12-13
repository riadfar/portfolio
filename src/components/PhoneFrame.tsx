type Props = { src: string; alt: string; width?: number }

// CSS-only device frame: hairline outer edge, a thin bezel, rounded screen. No notch, no shadow.
// `width` is the largest display width; the parent can make it narrower.
// Hover lifts the frame a few pixels; it lives here, not on the parent, so it never fights the fan's own translate.
export function PhoneFrame({ src, alt, width = 240 }: Props) {
  return (
    <div
      className="w-full rounded-[2.25rem] border border-line bg-surface p-[7px] transition-[translate,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-muted/60"
      style={{ maxWidth: width }}
    >
      <img
        src={src}
        alt={alt}
        width={540}
        height={1130}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-[1.85rem] bg-bg"
      />
    </div>
  )
}
