export interface PostAuthor {
  id: string
  name: string
  avatarUrl: string | null
}

export interface PostSummary {
  id: string
  title: string
  description: string
  thumbnailUrl: string | null
  tags: string[]
  author: PostAuthor
  likesCount: number
  commentsCount: number
  likedByMe: boolean
  createdAt: string
}

export interface PostDetail extends PostSummary {
  code: string | null
}

export interface Comment {
  id: string
  content: string
  author: PostAuthor
  createdAt: string
}

export interface Tag {
  id: string
  name: string
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

export type PostSort = 'recent' | 'popular'

export interface ListPostsParams {
  search?: string
  tags?: string[]
  sort?: PostSort
  page?: number
  limit?: number
}

export interface CreatePostPayload {
  title: string
  description: string
  code?: string
  thumbnailUrl?: string
  tags?: string[]
}

export interface LikeResponse {
  likesCount: number
  likedByMe: boolean
}
