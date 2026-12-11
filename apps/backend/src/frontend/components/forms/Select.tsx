'use client'

import type { ComponentProps } from 'react'
import { Icon } from '../Icon'

export type Option = { value: string; label: string }

type Props = Omit<ComponentProps<'select'>, 'children'> & {
  options: Option[]
  label: string
  /** Submit the parent form when the value changes (sort / category filters). */
  autoSubmit?: boolean
  outline?: boolean
  placeholder?: string
}

/** Native <select> styled as the design's pill dropdown. */
export function Select({ options, label, autoSubmit, outline, placeholder, className, onChange, ...rest }: Props) {
  return (
    <label className={['ui-select', outline && 'ui-select--outline', className].filter(Boolean).join(' ')}>
      <span className="sr-only">{label}</span>
      <select
        {...rest}
        onChange={(e) => {
          onChange?.(e)
          if (autoSubmit) e.currentTarget.form?.requestSubmit()
        }}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon name="chevron-down" className="ui-select__icon" />
    </label>
  )
}
