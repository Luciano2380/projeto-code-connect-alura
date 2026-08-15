import { Icon } from '../../atoms/Icon'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Digite o que você procura',
}: SearchBarProps) {
  return (
    <div className="flex items-center gap-4 rounded bg-cc-panel px-4 py-2 w-full">
      <Icon name="search" className="text-[24px] text-cc-chip" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Buscar posts"
        className="flex-1 bg-transparent outline-none border-none text-sm text-cc-offwhite placeholder-cc-chip"
      />
    </div>
  )
}

export default SearchBar
