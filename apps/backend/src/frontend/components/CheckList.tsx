import { Icon } from './Icon'

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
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
