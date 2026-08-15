import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppLayout } from '../../templates/AppLayout'
import { PostCard } from '../../organisms/PostCard'
import { CodeBlock } from '../../organisms/CodeBlock'
import { CommentSection } from '../../organisms/CommentSection'
import { useCurrentUser } from '../../../hooks/useCurrentUser'
import {
  createComment,
  getPost,
  likePost,
  listComments,
  unlikePost,
} from '../../../services/postsService'
import type { Comment, PostDetail } from '../../../services/post.types'

export function PostDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const { isLoggedIn } = useCurrentUser()
  const [post, setPost] = useState<PostDetail | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoadingPost, setIsLoadingPost] = useState(true)
  const [isLoadingComments, setIsLoadingComments] = useState(true)
  const [isSubmittingComment, setIsSubmittingComment] = useState(false)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    setIsLoadingPost(true)
    setNotFound(false)
    getPost(id)
      .then(setPost)
      .catch(() => setNotFound(true))
      .finally(() => setIsLoadingPost(false))
  }, [id])

  useEffect(() => {
    if (!id) return
    setIsLoadingComments(true)
    listComments(id)
      .then(setComments)
      .finally(() => setIsLoadingComments(false))
  }, [id])

  function handleLike() {
    if (!id || !post) return
    const action = post.likedByMe ? unlikePost : likePost
    action(id).then((result) => {
      setPost((current) =>
        current ? { ...current, likesCount: result.likesCount, likedByMe: result.likedByMe } : current,
      )
    })
  }

  function handleSubmitComment(content: string) {
    if (!id) return
    setIsSubmittingComment(true)
    createComment(id, content)
      .then((comment) => setComments((current) => [...current, comment]))
      .finally(() => setIsSubmittingComment(false))
  }

  if (isLoadingPost) {
    return (
      <AppLayout>
        <p className="text-cc-muted text-sm">Carregando...</p>
      </AppLayout>
    )
  }

  if (notFound || !post) {
    return (
      <AppLayout>
        <p className="text-cc-muted text-sm">Post não encontrado.</p>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="flex flex-col gap-10 items-start w-full">
        <div className="flex flex-col gap-6 items-start w-full">
          <PostCard post={post} variant="full" isLoggedIn={isLoggedIn} onLike={handleLike} />
          <CodeBlock code={post.code} />
        </div>

        <CommentSection
          comments={comments}
          isLoading={isLoadingComments}
          isLoggedIn={isLoggedIn}
          isSubmitting={isSubmittingComment}
          onSubmitComment={handleSubmitComment}
        />
      </div>
    </AppLayout>
  )
}

export default PostDetailsPage
