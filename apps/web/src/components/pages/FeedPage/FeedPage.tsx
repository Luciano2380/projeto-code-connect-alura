import { useCallback, useEffect, useState } from 'react'
import { AppLayout } from '../../templates/AppLayout'
import { PostSearchPanel } from '../../organisms/PostSearchPanel'
import { SortTabs } from '../../molecules/SortTabs'
import { PostGrid } from '../../organisms/PostGrid'
import { useCurrentUser } from '../../../hooks/useCurrentUser'
import { likePost, listPosts, unlikePost } from '../../../services/postsService'
import { listTags } from '../../../services/tagsService'
import type { PostSort, PostSummary } from '../../../services/post.types'

const PAGE_LIMIT = 10

export function FeedPage() {
  const { isLoggedIn } = useCurrentUser()
  const [search, setSearch] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [sort, setSort] = useState<PostSort>('recent')
  const [availableTags, setAvailableTags] = useState<string[]>([])
  const [posts, setPosts] = useState<PostSummary[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    listTags()
      .then((tags) => setAvailableTags(tags.map((tag) => tag.name)))
      .catch(() => {})
  }, [])

  const fetchPosts = useCallback(
    (targetPage: number, append: boolean) => {
      setIsLoading(true)
      listPosts({ search, tags: selectedTags, sort, page: targetPage, limit: PAGE_LIMIT })
        .then((response) => {
          setPosts((current) => (append ? [...current, ...response.data] : response.data))
          setTotalPages(response.meta.totalPages)
          setPage(response.meta.page)
        })
        .finally(() => setIsLoading(false))
    },
    [search, selectedTags, sort],
  )

  useEffect(() => {
    fetchPosts(1, false)
  }, [fetchPosts])

  function handleToggleTag(tag: string) {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((selected) => selected !== tag) : [...current, tag],
    )
  }

  function handleLike(postId: string) {
    const post = posts.find((current) => current.id === postId)
    if (!post) return

    const action = post.likedByMe ? unlikePost : likePost
    action(postId).then((result) => {
      setPosts((current) =>
        current.map((item) =>
          item.id === postId
            ? { ...item, likesCount: result.likesCount, likedByMe: result.likedByMe }
            : item,
        ),
      )
    })
  }

  return (
    <AppLayout>
      <div className="flex flex-col gap-12 items-center w-full">
        <PostSearchPanel
          search={search}
          onSearchChange={setSearch}
          availableTags={availableTags}
          selectedTags={selectedTags}
          onToggleTag={handleToggleTag}
          onClearTags={() => setSelectedTags([])}
        />

        <div className="flex flex-col gap-6 items-center w-full">
          <SortTabs value={sort} onChange={setSort} />
          <PostGrid
            posts={posts}
            isLoggedIn={isLoggedIn}
            isLoading={isLoading}
            hasMore={page < totalPages}
            onLoadMore={() => fetchPosts(page + 1, true)}
            onLike={handleLike}
          />
        </div>
      </div>
    </AppLayout>
  )
}

export default FeedPage
