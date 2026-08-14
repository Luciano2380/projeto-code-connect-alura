interface CheckboxProps {
  id: string
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function Checkbox({ id, label, checked, onChange }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="inline-flex items-center gap-2 cursor-pointer select-none text-sm text-cc-muted hover:text-cc-text transition-colors"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="
          w-4 h-4 rounded border-cc-border bg-cc-input
          text-cc-accent
          accent-cc-accent
          cursor-pointer
        "
      />
      {label}
    </label>
  )
}

export default Checkbox
