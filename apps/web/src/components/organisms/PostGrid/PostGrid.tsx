import { Button } from '../../atoms/Button'
import { PostCard } from '../PostCard'
import type { PostSummary } from '../../../services/post.types'

interface PostGridProps {
  posts: PostSummary[]
  isLoggedIn: boolean
  isLoading: boolean
  hasMore: boolean
  onLoadMore: () => void
  onLike: (postId: string) => void
}

export function PostGrid({
  posts,
  isLoggedIn,
  isLoading,
  hasMore,
  onLoadMore,
  onLike,
}: PostGridProps) {
  if (!isLoading && posts.length === 0) {
    return (
      <p className="text-cc-muted text-sm w-full text-center py-10">Nenhum post encontrado.</p>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            isLoggedIn={isLoggedIn}
            onLike={() => onLike(post.id)}
          />
        ))}
      </div>

      {isLoading && <p className="text-cc-muted text-sm">Carregando...</p>}

      {!isLoading && hasMore && (
        <Button variant="ghost" onClick={onLoadMore} className="w-auto px-8">
          Carregar mais
        </Button>
      )}
    </div>
  )
}

export default PostGrid
