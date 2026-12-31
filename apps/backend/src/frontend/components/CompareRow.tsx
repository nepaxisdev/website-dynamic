'use client'

import { Icon } from './Icon'
import { useAnimatedDetails } from './useAnimatedDetails'

/** Phone version of one comparison row: the criterion opens to show every option's value. */
export function CompareRow({ label, options, cells, defaultOpen }: { label: string; options: string[]; cells: string[]; defaultOpen?: boolean }) {
  const { ref, toggle } = useAnimatedDetails()

  return (
    <details ref={ref} className="compare-row" open={defaultOpen}>
      <summary className="compare-row__head" onClick={toggle}>
        <span>{label}</span>
        <Icon name="chevron-down" className="compare-row__chevron" />
      </summary>
      <div data-panel>
        <dl className="compare-row__list" data-panel-content>
          {options.map((o, i) => (
            <div key={o} className="compare-row__pair">
              <dt>{o}</dt>
              <dd>{cells[i]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  )
}
