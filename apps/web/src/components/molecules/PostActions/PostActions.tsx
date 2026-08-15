import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../../atoms/Icon'

interface PostActionsProps {
  likesCount: number
  commentsCount: number
  likedByMe: boolean
  isLoggedIn: boolean
  onLike: () => void
  onCommentClick?: () => void
  onShare?: () => void
}

export function PostActions({
  likesCount,
  commentsCount,
  likedByMe,
  isLoggedIn,
  onLike,
  onCommentClick,
  onShare,
}: PostActionsProps) {
  const navigate = useNavigate()

  function guard(action: () => void) {
    return (event: MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()
      if (!isLoggedIn) {
        navigate('/login')
        return
      }
      action()
    }
  }

  function handleShareClick(event: MouseEvent) {
    event.preventDefault()
    event.stopPropagation()
    onShare?.()
  }

  return (
    <div className="flex flex-1 items-center gap-4 text-cc-gray">
      <button
        type="button"
        onClick={guard(onLike)}
        aria-pressed={likedByMe}
        aria-label={likedByMe ? 'Descurtir post' : 'Curtir post'}
        className={`flex flex-col items-center justify-center gap-0 bg-transparent border-none p-0 cursor-pointer ${
          likedByMe ? 'text-cc-accent' : ''
        }`}
      >
        <Icon name="code" className="text-[24px]" />
        <span className="text-sm">{likesCount}</span>
      </button>
      <button
        type="button"
        onClick={handleShareClick}
        aria-label="Compartilhar post"
        className="flex flex-col items-center justify-center gap-0 bg-transparent border-none p-0 cursor-pointer"
      >
        <Icon name="share" className="text-[24px]" />
      </button>
      <button
        type="button"
        onClick={guard(() => onCommentClick?.())}
        aria-label="Comentar no post"
        className="flex flex-col items-center justify-center gap-0 bg-transparent border-none p-0 cursor-pointer"
      >
        <Icon name="chat" className="text-[24px]" />
        <span className="text-sm">{commentsCount}</span>
      </button>
    </div>
  )
}

export default PostActions
