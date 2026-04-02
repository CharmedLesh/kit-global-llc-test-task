export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Post {
  id: string;
  userId: string;
  authorName: string;
  title: string;
  body: string;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  parentId: string | null;
  userId: string;
  name: string;
  email: string;
  body: string;
  createdAt: string;
}

export interface PostFilters {
  search: string;
  myPostsOnly: boolean;
}
