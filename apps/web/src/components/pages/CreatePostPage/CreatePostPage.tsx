import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '../../templates/AppLayout'
import { Button } from '../../atoms/Button'
import { Textarea } from '../../atoms/Textarea'
import { Tag } from '../../atoms/Tag'
import { FormField } from '../../molecules/FormField'
import { PostCard } from '../../organisms/PostCard'
import { createPost } from '../../../services/postsService'
import { getPostsErrorMessage } from '../../../services/errorMessages'
import type { PostSummary } from '../../../services/post.types'

export function CreatePostPage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [code, setCode] = useState('')
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const previewPost: PostSummary = {
    id: 'preview',
    title: title || 'Título do post',
    description: description || 'Descrição do post...',
    thumbnailUrl: thumbnailUrl || null,
    tags,
    author: { id: 'me', name: 'Você', avatarUrl: null },
    likesCount: 0,
    commentsCount: 0,
    likedByMe: false,
    createdAt: new Date().toISOString(),
  }

  function handleAddTag(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter') return
    event.preventDefault()
    const value = tagInput.trim()
    if (!value || tags.includes(value)) {
      setTagInput('')
      return
    }
    setTags((current) => [...current, value])
    setTagInput('')
  }

  function handleRemoveTag(tag: string) {
    setTags((current) => current.filter((current_) => current_ !== tag))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!title.trim() || !description.trim()) return

    setIsSubmitting(true)
    setErrorMessage('')
    try {
      const post = await createPost({
        title: title.trim(),
        description: description.trim(),
        code: code.trim() || undefined,
        thumbnailUrl: thumbnailUrl.trim() || undefined,
        tags,
      })
      navigate(`/posts/${post.id}`)
    } catch (error) {
      setErrorMessage(getPostsErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AppLayout>
      <div className="flex flex-col gap-8 items-start w-full rounded-lg bg-cc-panel p-8">
        <h1 className="m-0 text-[26px] font-semibold text-cc-offwhite">Novo projeto</h1>

        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-6 items-start w-full">
          <div className="flex flex-col gap-4 w-full md:w-[420px] shrink-0">
            <div className="pointer-events-none">
              <PostCard post={previewPost} variant="compact" isLoggedIn={false} onLike={() => {}} />
            </div>
            <FormField
              id="thumbnailUrl"
              label="URL da imagem (opcional)"
              inputProps={{
                value: thumbnailUrl,
                onChange: (event) => setThumbnailUrl(event.target.value),
                placeholder: 'https://...',
              }}
            />
          </div>

          <div className="flex flex-col gap-6 items-stretch flex-1 w-full">
            <FormField
              id="title"
              label="Nome do projeto"
              inputProps={{
                value: title,
                onChange: (event) => setTitle(event.target.value),
                required: true,
              }}
            />

            <div className="flex flex-col gap-1.5">
              <label htmlFor="description" className="text-sm font-medium text-cc-text">
                Descrição
              </label>
              <Textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={6}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="code" className="text-sm font-medium text-cc-text">
                Código (opcional)
              </label>
              <Textarea
                id="code"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                rows={6}
                className="font-mono"
              />
            </div>

            <div className="flex flex-col gap-4">
              <FormField
                id="tags"
                label="Tags"
                inputProps={{
                  value: tagInput,
                  onChange: (event) => setTagInput(event.target.value),
                  onKeyDown: handleAddTag,
                  placeholder: 'Digite e pressione Enter',
                }}
              />
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Tag key={tag} onRemove={() => handleRemoveTag(tag)}>
                      {tag}
                    </Tag>
                  ))}
                </div>
              )}
            </div>

            {errorMessage && (
              <p role="alert" className="text-cc-error text-sm">
                {errorMessage}
              </p>
            )}

            <div className="flex gap-6 items-center w-full">
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate('/posts')}
                className="flex-1"
              >
                Descartar
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting || !title.trim() || !description.trim()}
                className="flex-1"
              >
                {isSubmitting ? 'Publicando...' : 'Publicar'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}

export default CreatePostPage
