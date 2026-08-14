import type { InputHTMLAttributes } from 'react'
import { Input } from '../../atoms/Input'

interface FormFieldProps {
  id: string
  label: string
  inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>
}

export function FormField({ id, label, inputProps }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-cc-text"
      >
        {label}
      </label>
      <Input id={id} {...inputProps} />
    </div>
  )
}

export default FormField
