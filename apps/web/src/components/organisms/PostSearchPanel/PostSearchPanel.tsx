import { SearchBar } from '../../molecules/SearchBar'
import { TagFilterList } from '../../molecules/TagFilterList'

interface PostSearchPanelProps {
  search: string
  onSearchChange: (value: string) => void
  availableTags: string[]
  selectedTags: string[]
  onToggleTag: (tag: string) => void
  onClearTags: () => void
}

export function PostSearchPanel({
  search,
  onSearchChange,
  availableTags,
  selectedTags,
  onToggleTag,
  onClearTags,
}: PostSearchPanelProps) {
  return (
    <div className="flex flex-col gap-4 items-start w-full">
      <SearchBar value={search} onChange={onSearchChange} />
      <TagFilterList
        availableTags={availableTags}
        selectedTags={selectedTags}
        onToggle={onToggleTag}
        onClearAll={onClearTags}
      />
    </div>
  )
}

export default PostSearchPanel
