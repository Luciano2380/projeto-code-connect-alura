import { Avatar } from '../../atoms/Avatar'
import { toHandle } from '../../../utils/handle'
import type { Comment } from '../../../services/post.types'

interface CommentItemProps {
  comment: Comment
}

export function CommentItem({ comment }: CommentItemProps) {
  return (
    <div className="flex gap-2 items-start w-full py-4 border-b border-cc-panel/20 last:border-b-0">
      <Avatar name={comment.author.name} src={comment.author.avatarUrl} size={32} />
      <p className="text-sm text-cc-panel m-0">
        <span className="font-semibold">{toHandle(comment.author.name)}</span>{' '}
        {comment.content}
      </p>
    </div>
  )
}

export default CommentItem
