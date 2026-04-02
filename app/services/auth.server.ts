import "server-only";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./firebase.server";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-in-production";
const COOKIE_NAME = "session";
const MAX_AGE = 7 * 24 * 60 * 60;

export interface SessionUser {
  id: string;
  email: string;
  name: string;
}

function createToken(user: SessionUser): string {
  return jwt.sign(user, JWT_SECRET, { expiresIn: "7d" });
}

export function verifySessionToken(token: string): SessionUser | null {
  try {
    return jwt.verify(token, JWT_SECRET) as SessionUser;
  } catch {
    return null;
  }
}

export async function setSessionCookie(user: SessionUser) {
  const token = createToken(user);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    maxAge: MAX_AGE,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getUserFromCookies(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getUserFromCookies();
  if (!user) redirect("/auth/login");
  return user;
}

export async function signup(
  name: string,
  email: string,
  password: string
): Promise<SessionUser> {
  const existing = await db
    .collection("users")
    .where("email", "==", email)
    .limit(1)
    .get();

  if (!existing.empty) {
    throw new Error("Email already registered");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const userRef = await db.collection("users").add({
    email,
    name,
    passwordHash,
    createdAt: new Date().toISOString(),
  });

  return { id: userRef.id, email, name };
}

export async function getUserById(
  id: string
): Promise<{ id: string; name: string; email: string } | null> {
  const doc = await db.collection("users").doc(id).get();
  if (!doc.exists) return null;
  const data = doc.data()!;
  return { id: doc.id, name: data.name, email: data.email };
}

export async function updateUser(
  id: string,
  data: { name?: string; email?: string }
): Promise<SessionUser> {
  if (data.email) {
    const existing = await db
      .collection("users")
      .where("email", "==", data.email)
      .limit(1)
      .get();
    if (!existing.empty && existing.docs[0].id !== id) {
      throw new Error("Email already taken");
    }
  }

  await db.collection("users").doc(id).update(data);

  if (data.name) {
    const posts = await db
      .collection("posts")
      .where("userId", "==", id)
      .get();
    const batch = db.batch();
    posts.docs.forEach((doc) => batch.update(doc.ref, { authorName: data.name }));
    await batch.commit();
  }

  const updated = await db.collection("users").doc(id).get();
  const userData = updated.data()!;
  return { id, email: userData.email, name: userData.name };
}

export async function login(
  email: string,
  password: string
): Promise<SessionUser> {
  const snapshot = await db
    .collection("users")
    .where("email", "==", email)
    .limit(1)
    .get();

  if (snapshot.empty) {
    throw new Error("Invalid email or password");
  }

  const doc = snapshot.docs[0];
  const userData = doc.data();

  const valid = await bcrypt.compare(password, userData.passwordHash);
  if (!valid) {
    throw new Error("Invalid email or password");
  }

  return { id: doc.id, email: userData.email, name: userData.name };
}
