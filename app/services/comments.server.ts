import "server-only";
import { db } from "./firebase.server";
import { FieldValue } from "firebase-admin/firestore";
import type { Comment } from "~/types";

const commentsRef = db.collection("comments");

export async function getComments(postId: string): Promise<Comment[]> {
  const snapshot = await commentsRef
    .where("postId", "==", postId)
    .orderBy("createdAt", "asc")
    .get();
  return snapshot.docs.map(docToComment);
}

export async function addComment(data: {
  postId: string;
  parentId: string | null;
  userId: string;
  name: string;
  email: string;
  body: string;
}): Promise<Comment> {
  const now = new Date().toISOString();
  const docRef = await commentsRef.add({ ...data, createdAt: now });
  await db.collection("posts").doc(data.postId).update({
    commentCount: FieldValue.increment(1),
  });
  return { id: docRef.id, ...data, createdAt: now };
}

function docToComment(doc: FirebaseFirestore.QueryDocumentSnapshot): Comment {
  const data = doc.data();
  return {
    id: doc.id,
    postId: data.postId,
    parentId: data.parentId ?? null,
    userId: data.userId ?? "",
    name: data.name,
    email: data.email,
    body: data.body,
    createdAt: data.createdAt,
  };
}
