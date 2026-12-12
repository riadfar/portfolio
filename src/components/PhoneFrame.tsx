type Props = { src: string; alt: string; width?: number }

// CSS-only device frame: hairline outer edge, a thin bezel, rounded screen. No notch, no shadow.
// `width` is the largest display width; the parent can make it narrower.
export function PhoneFrame({ src, alt, width = 240 }: Props) {
  return (
    <div className="w-full rounded-[2.25rem] border border-line bg-surface p-[7px]" style={{ maxWidth: width }}>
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
