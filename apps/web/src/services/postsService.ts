import { http } from './http'
import type {
  Comment,
  CreatePostPayload,
  LikeResponse,
  ListPostsParams,
  PaginatedResponse,
  PostDetail,
  PostSummary,
} from './post.types'

export async function listPosts(
  params: ListPostsParams,
): Promise<PaginatedResponse<PostSummary>> {
  const { data } = await http.get<PaginatedResponse<PostSummary>>('/posts', {
    params: {
      search: params.search || undefined,
      tags: params.tags && params.tags.length > 0 ? params.tags.join(',') : undefined,
      sort: params.sort,
      page: params.page,
      limit: params.limit,
    },
  })
  return data
}

export async function getPost(id: string): Promise<PostDetail> {
  const { data } = await http.get<PostDetail>(`/posts/${id}`)
  return data
}

export async function createPost(payload: CreatePostPayload): Promise<PostDetail> {
  const { data } = await http.post<PostDetail>('/posts', payload)
  return data
}

export async function listComments(postId: string): Promise<Comment[]> {
  const { data } = await http.get<Comment[]>(`/posts/${postId}/comments`)
  return data
}

export async function createComment(postId: string, content: string): Promise<Comment> {
  const { data } = await http.post<Comment>(`/posts/${postId}/comments`, { content })
  return data
}

export async function likePost(postId: string): Promise<LikeResponse> {
  const { data } = await http.post<LikeResponse>(`/posts/${postId}/likes`)
  return data
}

export async function unlikePost(postId: string): Promise<LikeResponse> {
  const { data } = await http.delete<LikeResponse>(`/posts/${postId}/likes`)
  return data
}
