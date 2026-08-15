import { Prisma } from '@prisma/client';

export const postWithRelationsInclude = {
  author: true,
  tags: { include: { tag: true } },
  _count: { select: { comments: true, likes: true } },
} satisfies Prisma.PostInclude;

export type PostWithRelations = Prisma.PostGetPayload<{
  include: typeof postWithRelationsInclude;
}>;

export const commentWithAuthorInclude = {
  author: true,
} satisfies Prisma.CommentInclude;

export type CommentWithAuthor = Prisma.CommentGetPayload<{
  include: typeof commentWithAuthorInclude;
}>;
