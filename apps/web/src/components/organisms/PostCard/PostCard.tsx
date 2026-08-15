import { Link } from 'react-router-dom'
import { PostThumbnail } from '../../molecules/PostThumbnail'
import { PostTagList } from '../../molecules/PostTagList'
import { PostActions } from '../../molecules/PostActions'
import { PostMeta } from '../../molecules/PostMeta'
import type { PostSummary } from '../../../services/post.types'

interface PostCardProps {
  post: PostSummary
  variant?: 'compact' | 'full'
  isLoggedIn: boolean
  onLike: () => void
  onCommentClick?: () => void
}

export function PostCard({
  post,
  variant = 'compact',
  isLoggedIn,
  onLike,
  onCommentClick,
}: PostCardProps) {
  const isCompact = variant === 'compact'
  const postUrl = `/posts/${post.id}`

  function handleShare() {
    const url = `${window.location.origin}${postUrl}`
    if (navigator.share) {
      navigator.share({ title: post.title, url }).catch(() => {})
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {})
    }
  }

  const thumbnail = (
    <PostThumbnail
      thumbnailUrl={post.thumbnailUrl}
      alt={post.title}
      className={isCompact ? 'h-[240px] w-full' : 'h-[320px] w-full'}
    />
  )

  const titleAndDescription = (
    <div className="flex flex-col gap-2 text-cc-chip">
      <h3 className={`m-0 font-semibold ${isCompact ? 'text-lg line-clamp-2' : 'text-[22px]'}`}>
        {post.title}
      </h3>
      <p className={`m-0 text-sm ${isCompact ? 'line-clamp-3' : ''}`}>{post.description}</p>
    </div>
  )

  return (
    <article className="flex flex-col items-start w-full rounded-lg overflow-hidden">
      {isCompact ? (
        <Link to={postUrl} className="contents no-underline text-inherit">
          {thumbnail}
        </Link>
      ) : (
        thumbnail
      )}

      <div className="flex flex-col gap-4 bg-cc-panel p-4 rounded-b-lg w-full">
        {isCompact ? (
          <Link to={postUrl} className="contents no-underline text-inherit">
            {titleAndDescription}
          </Link>
        ) : (
          titleAndDescription
        )}

        <PostTagList tags={post.tags} variant="dark" />

        <div className="flex items-center justify-between w-full">
          <PostActions
            likesCount={post.likesCount}
            commentsCount={post.commentsCount}
            likedByMe={post.likedByMe}
            isLoggedIn={isLoggedIn}
            onLike={onLike}
            onCommentClick={onCommentClick}
            onShare={handleShare}
          />
          <PostMeta author={post.author} />
        </div>
      </div>
    </article>
  )
}

export default PostCard
