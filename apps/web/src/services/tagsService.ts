import { http } from './http'
import type { Tag } from './post.types'

export async function listTags(): Promise<Tag[]> {
  const { data } = await http.get<Tag[]>('/tags')
  return data
}
