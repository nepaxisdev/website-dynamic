import type { ComponentProps } from 'react'
import { Icon } from '../Icon'
import type { Option } from './Select'

type FieldBase = { label: string; name: string; error?: string }

function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p className="field__error" id={id}>
      {error}
    </p>
  ) : null
}

/** Underlined input with floating label. */
export function TextField({ label, name, error, type = 'text', ...rest }: FieldBase & ComponentProps<'input'>) {
  const id = `f-${name}`
  return (
    <div className="field">
      <input
        id={id}
        name={name}
        type={type}
        placeholder=" "
        className="field__control"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        {...rest}
      />
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <FieldError id={`${id}-err`} error={error} />
    </div>
  )
}

export function TextAreaField({ label, name, error, ...rest }: FieldBase & ComponentProps<'textarea'>) {
  const id = `f-${name}`
  return (
    <div className="field">
      <textarea id={id} name={name} placeholder=" " className="field__control" aria-invalid={error ? true : undefined} {...rest} />
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <FieldError id={`${id}-err`} error={error} />
    </div>
  )
}

/** Select field: label above, chevron on the right. */
export function SelectField({ label, name, error, options, placeholder = 'Select an option', ...rest }: FieldBase & ComponentProps<'select'> & { options: Option[]; placeholder?: string }) {
  const id = `f-${name}`
  return (
    <div className="field field--select">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <select id={id} name={name} className="field__control" defaultValue="" {...rest}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon name="chevron-down" className="field__chevron" />
      <FieldError id={`${id}-err`} error={error} />
    </div>
  )
}
