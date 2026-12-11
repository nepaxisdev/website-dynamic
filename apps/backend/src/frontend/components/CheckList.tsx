import { Icon } from './Icon'

/** Ticked list. `dark` draws the tick in black for light backgrounds. */
export function CheckList({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={`check-list${dark ? ' check-list--dark' : ''}`}>
      {items.map((item) => (
        <li key={item}>
          <span className="check-list__icon">
            <Icon name="caret-down-right" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}
