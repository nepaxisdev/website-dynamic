import { ICONS, type IconName } from './icons.data'

type Props = { name: IconName; className?: string; size?: number; title?: string }

/** Inline SVG icon from the Figma exports; colour follows `currentColor`. */
export function Icon({ name, className, size, title }: Props) {
  const icon = ICONS[name]
  const w = size ?? icon.w
  const h = size ? (size * icon.h) / icon.w : icon.h
  return (
    <svg
      className={className}
      width={w}
      height={h}
      viewBox={icon.vb}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  )
}

export type { IconName }
