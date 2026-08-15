import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Textarea } from '../../atoms/Textarea'
import { Button } from '../../atoms/Button'

interface CommentFormProps {
  isLoggedIn: boolean
  isSubmitting?: boolean
  onSubmit: (content: string) => void
}

export function CommentForm({ isLoggedIn, isSubmitting = false, onSubmit }: CommentFormProps) {
  const [content, setContent] = useState('')

  if (!isLoggedIn) {
    return (
      <p className="text-sm text-cc-panel">
        <Link to="/login" className="font-semibold underline">
          Entre
        </Link>{' '}
        para comentar.
      </p>
    )
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = content.trim()
    if (!trimmed) return
    onSubmit(trimmed)
    setContent('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 items-end w-full">
      <Textarea
        id="new-comment"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Escreva um comentário..."
        rows={3}
        className="w-full"
      />
      <Button
        type="submit"
        variant="primary"
        disabled={isSubmitting || !content.trim()}
        className="w-auto px-6"
      >
        {isSubmitting ? 'Enviando...' : 'Comentar'}
      </Button>
    </form>
  )
}

export default CommentForm
