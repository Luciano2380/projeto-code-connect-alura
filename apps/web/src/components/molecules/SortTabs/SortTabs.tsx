import type { PostSort } from '../../../services/post.types'

interface SortTabsProps {
  value: PostSort
  onChange: (value: PostSort) => void
}

const OPTIONS: { value: PostSort; label: string }[] = [
  { value: 'recent', label: 'Recentes' },
  { value: 'popular', label: 'Populares' },
]

export function SortTabs({ value, onChange }: SortTabsProps) {
  return (
    <div role="tablist" aria-label="Ordenar posts" className="flex gap-6 items-start justify-center w-full">
      {OPTIONS.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={`px-1 pb-1 text-center text-[22px] bg-transparent border-none cursor-pointer ${
              isActive
                ? 'text-cc-accent font-semibold underline underline-offset-4'
                : 'text-cc-gray'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default SortTabs
