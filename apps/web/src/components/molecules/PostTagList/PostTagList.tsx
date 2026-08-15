import { Tag } from '../../atoms/Tag'

interface PostTagListProps {
  tags: string[]
  variant?: 'light' | 'dark'
}

export function PostTagList({ tags, variant = 'dark' }: PostTagListProps) {
  if (tags.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-2.5 items-start w-full">
      {tags.map((tag) => (
        <Tag key={tag} variant={variant}>
          {tag}
        </Tag>
      ))}
    </div>
  )
}

export default PostTagList
