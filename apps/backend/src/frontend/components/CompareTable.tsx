import { CompareRow } from './CompareRow'

type Props = {
  /** First entry labels the criteria column and may be empty. */
  columns: string[]
  /** Each row: criterion, then one value per remaining column. */
  rows: string[][]
}

/**
 * Comparison table with the last column highlighted.
 * Tablet and up: a normal table. Phones: transposed, one accordion row per criterion (Figma 777:1729).
 */
export function CompareTable({ columns, rows }: Props) {
  const options = columns.slice(1)
  return (
    <div data-reveal="fade">
      <table className="compare__table">
        <colgroup>
          {columns.map((_, i) => (
            <col key={i} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i} scope="col">
                {c || <span className="sr-only">Criteria</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...cells]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="compare__accordion">
        {rows.map(([label, ...cells], i) => (
          <CompareRow key={label} label={label} options={options} cells={cells} defaultOpen={i === 0} />
        ))}
      </div>
    </div>
  )
}
