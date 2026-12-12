// Shared bits of the inline diagrams. Colours come from theme tokens via Tailwind fill-/stroke- classes,
// so both themes work without extra code.

// Hairline strokes, no fills unless a shape asks for one. Diagrams are drawn ~360 units wide and shown
// at most ~1.3x, so 1-unit strokes stay hairlines and 13-unit labels stay 12-17 px.
export const svgClass = 'block h-auto w-full fill-none stroke-1 [stroke-linecap:round] [stroke-linejoin:round]'
export const text = 'font-mono text-[13px] stroke-none'

export function Arrowhead({ id, className }: { id: string; className: string }) {
  return (
    <marker id={id} viewBox="0 0 8 8" refX={7} refY={4} markerWidth={8} markerHeight={8} markerUnits="userSpaceOnUse" orient="auto">
      <path d="M1 1 7 4 1 7" className={className} />
    </marker>
  )
}
