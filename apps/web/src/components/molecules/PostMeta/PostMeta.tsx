import { Avatar } from '../../atoms/Avatar'
import { toHandle } from '../../../utils/handle'
import type { PostAuthor } from '../../../services/post.types'

interface PostMetaProps {
  author: PostAuthor
  size?: number
  className?: string
}

export function PostMeta({ author, size = 32, className = '' }: PostMetaProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Avatar name={author.name} src={author.avatarUrl} size={size} />
      <span className="text-sm font-semibold whitespace-nowrap">{toHandle(author.name)}</span>
    </div>
  )
}

export default PostMeta
