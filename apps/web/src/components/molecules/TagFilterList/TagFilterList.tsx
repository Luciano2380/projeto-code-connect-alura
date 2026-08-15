import { Tag } from '../../atoms/Tag'

interface TagFilterListProps {
  availableTags: string[]
  selectedTags: string[]
  onToggle: (tag: string) => void
  onClearAll: () => void
}

export function TagFilterList({
  availableTags,
  selectedTags,
  onToggle,
  onClearAll,
}: TagFilterListProps) {
  if (availableTags.length === 0) {
    return null
  }

  const unselectedTags = availableTags.filter((tag) => !selectedTags.includes(tag))

  return (
    <div className="flex flex-col gap-2 items-center w-full">
      <div className="flex flex-wrap gap-2 items-center w-full">
        {selectedTags.map((tag) => (
          <Tag key={tag} onRemove={() => onToggle(tag)}>
            {tag}
          </Tag>
        ))}
        {unselectedTags.map((tag) => (
          <Tag key={tag} onClick={() => onToggle(tag)}>
            {tag}
          </Tag>
        ))}
      </div>
      {selectedTags.length > 0 && (
        <button
          type="button"
          onClick={onClearAll}
          className="self-end text-sm text-cc-gray bg-transparent border-none cursor-pointer p-0"
        >
          Limpar tudo
        </button>
      )}
    </div>
  )
}

export default TagFilterList
