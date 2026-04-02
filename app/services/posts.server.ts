import "server-only";
import { db } from "./firebase.server";
import type { Post } from "~/types";

const postsRef = db.collection("posts");

const DEFAULT_PAGE_SIZE = 12;

export type DateRange = "24h" | "month" | "year" | "all";
export type SortBy = "newest" | "oldest" | "most-commented";

function getDateThreshold(dateRange: DateRange): string | null {
  const now = new Date();
  switch (dateRange) {
    case "24h": {
      const d = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      return d.toISOString();
    }
    case "month": {
      const d = new Date(now);
      d.setMonth(d.getMonth() - 1);
      return d.toISOString();
    }
    case "year": {
      return new Date(now.getFullYear(), 0, 1).toISOString();
    }
    case "all":
      return null;
  }
}

export async function getPosts(
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
  options: { dateRange?: DateRange; sortBy?: SortBy } = {}
): Promise<{ posts: Post[]; hasMore: boolean }> {
  const { dateRange = "all", sortBy = "newest" } = options;
  const threshold = getDateThreshold(dateRange);
  const offset = (page - 1) * pageSize;

  if (sortBy === "oldest") {
    let query: FirebaseFirestore.Query = postsRef;
    if (threshold) {
      query = query.where("createdAt", ">=", threshold);
    }
    query = query.orderBy("createdAt", "desc").limit(1000);
    const snapshot = await query.get();
    const all = snapshot.docs.map(docToPost).reverse();
    const posts = all.slice(offset, offset + pageSize);
    const hasMore = all.length > offset + pageSize;
    return { posts, hasMore };
  }

  if (sortBy === "most-commented") {
    let query: FirebaseFirestore.Query = postsRef;
    if (threshold) {
      query = query
        .where("createdAt", ">=", threshold)
        .orderBy("createdAt", "desc")
        .limit(1000);
      const snapshot = await query.get();
      const all = snapshot.docs.map(docToPost);
      all.sort((a, b) => b.commentCount - a.commentCount);
      const posts = all.slice(offset, offset + pageSize);
      const hasMore = all.length > offset + pageSize;
      return { posts, hasMore };
    }
    query = query.orderBy("commentCount", "desc");
    const snapshot = await query.offset(offset).limit(pageSize + 1).get();
    const docs = snapshot.docs;
    const hasMore = docs.length > pageSize;
    const posts = docs.slice(0, pageSize).map(docToPost);
    return { posts, hasMore };
  }

  let query: FirebaseFirestore.Query = postsRef;
  if (threshold) {
    query = query.where("createdAt", ">=", threshold);
  }
  query = query.orderBy("createdAt", "desc");
  const snapshot = await query.offset(offset).limit(pageSize + 1).get();
  const docs = snapshot.docs;
  const hasMore = docs.length > pageSize;
  const posts = docs.slice(0, pageSize).map(docToPost);
  return { posts, hasMore };
}

export async function getPostsByUser(userId: string): Promise<Post[]> {
  const snapshot = await postsRef
    .where("userId", "==", userId)
    .orderBy("createdAt", "desc")
    .get();
  return snapshot.docs.map(docToPost);
}

export async function getPost(id: string): Promise<Post | null> {
  const doc = await postsRef.doc(id).get();
  if (!doc.exists) return null;
  return docToPost(doc);
}

export async function createPost(data: {
  userId: string;
  authorName: string;
  title: string;
  body: string;
}): Promise<Post> {
  const now = new Date().toISOString();
  const docRef = await postsRef.add({
    ...data,
    commentCount: 0,
    createdAt: now,
    updatedAt: now,
  });
  return {
    id: docRef.id,
    ...data,
    commentCount: 0,
    createdAt: now,
    updatedAt: now,
  };
}

export async function updatePost(
  id: string,
  data: { title: string; body: string }
): Promise<Post> {
  const now = new Date().toISOString();
  await postsRef.doc(id).update({ ...data, updatedAt: now });
  const updated = await postsRef.doc(id).get();
  return docToPost(updated);
}

export async function deletePost(id: string): Promise<void> {
  const comments = await db
    .collection("comments")
    .where("postId", "==", id)
    .get();
  const batch = db.batch();
  comments.docs.forEach((doc) => batch.delete(doc.ref));
  batch.delete(postsRef.doc(id));
  await batch.commit();
}

function docToPost(
  doc: FirebaseFirestore.QueryDocumentSnapshot | FirebaseFirestore.DocumentSnapshot
): Post {
  const data = doc.data()!;
  return {
    id: doc.id,
    userId: data.userId,
    authorName: data.authorName,
    title: data.title,
    body: data.body,
    commentCount: data.commentCount ?? 0,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}
