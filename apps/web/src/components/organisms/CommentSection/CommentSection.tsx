import { CommentItem } from '../../molecules/CommentItem'
import { CommentForm } from '../../molecules/CommentForm'
import type { Comment } from '../../../services/post.types'

interface CommentSectionProps {
  comments: Comment[]
  isLoading: boolean
  isLoggedIn: boolean
  isSubmitting?: boolean
  onSubmitComment: (content: string) => void
}

export function CommentSection({
  comments,
  isLoading,
  isLoggedIn,
  isSubmitting,
  onSubmitComment,
}: CommentSectionProps) {
  return (
    <section className="flex flex-col gap-6 items-start w-full bg-cc-gray px-4 py-8">
      <h2 className="m-0 text-[22px] font-semibold text-cc-panel">Comentários</h2>

      {isLoading ? (
        <p className="text-cc-panel text-sm">Carregando comentários...</p>
      ) : comments.length === 0 ? (
        <p className="text-cc-panel text-sm">Nenhum comentário ainda. Seja o primeiro a comentar!</p>
      ) : (
        <div className="flex flex-col w-full">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>
      )}

      <CommentForm isLoggedIn={isLoggedIn} isSubmitting={isSubmitting} onSubmit={onSubmitComment} />
    </section>
  )
}

export default CommentSection
