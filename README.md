## Tech Stack

- **Next.js 15**
- **React 19**
- **TypeScript 5**
- **Firebase Admin SDK**
- **Redux Toolkit**
- **Zod**
- **Tailwind CSS 4**
- **Vitest + React Testing Library**
- **JWT + bcrypt**

### Prerequisites

- Node.js 18+
- A Firebase project with Firestore enabled

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in the values:

| Variable | Description |
|---|---|
| `FIREBASE_SERVICE_ACCOUNT_KEY` | Full JSON Firebase service account key (single line) |
| `JWT_SECRET` | Secret key for signing JWT session tokens |

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com) and create a project.
2. Enable **Cloud Firestore** in the project.
3. Go to **Project Settings > Service accounts > Generate new private key**.
4. Copy the full JSON content into the `FIREBASE_SERVICE_ACCOUNT_KEY` environment variable.

**Required Firestore composite indexes:**

| Collection | Fields | Order |
|---|---|---|
| `posts` | `createdAt` | Descending |
| `posts` | `userId`, `createdAt` | Ascending, Descending |
| `posts` | `commentCount` | Descending |
| `comments` | `postId`, `createdAt` | Ascending, Ascending |

If a missing index is needed, Firestore will log an error with a direct link to create it automatically.

### 4. Run the development server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### 5. Build for production

```bash
npm run build
npm start
```

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run typecheck` | Run TypeScript type checking |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |

## Project Structure

```
app/
├── layout.tsx                          # Root layout (HTML shell, fonts, global CSS)
├── globals.css                         # Tailwind CSS imports and theme
│
├── (main)/                             # Route group — shared layout (Navbar, Footer, Redux)
│   ├── layout.tsx                      # Reads session cookie, passes user to ClientShell
│   ├── ClientShell.tsx                 # Client wrapper: StoreProvider, Navbar, Footer, Toast
│   ├── page.tsx                        # Home page — fetches initial posts (SSR)
│   ├── HomeClient.tsx                  # Infinite scroll, filters, post grid
│   │
│   ├── auth/
│   │   ├── login/
│   │   │   ├── page.tsx                # Login page (redirects if already logged in)
│   │   │   └── LoginClient.tsx         # Login form with useActionState
│   │   ├── signup/
│   │   │   ├── page.tsx                # Signup page
│   │   │   └── SignupClient.tsx        # Signup form with useActionState
│   │   └── logout/
│   │       └── route.ts               # POST route handler — clears cookie, redirects
│   │
│   ├── posts/
│   │   ├── new/
│   │   │   ├── page.tsx               # Create post page (auth required)
│   │   │   └── NewPostClient.tsx      # Post creation form
│   │   └── [postId]/
│   │       ├── page.tsx               # Post detail — post content + comments
│   │       ├── not-found.tsx          # Post-specific 404
│   │       └── edit/
│   │           ├── page.tsx           # Edit post page (owner only)
│   │           └── EditPostClient.tsx # Post edit form
│   │
│   ├── profile/
│   │   ├── page.tsx                   # Own profile — user info + posts list
│   │   └── settings/
│   │       ├── page.tsx               # Settings page (auth required)
│   │       └── SettingsClient.tsx     # Name/email update form
│   │
│   └── users/
│       └── [userId]/
│           ├── page.tsx               # Public user profile
│           └── not-found.tsx          # User-specific 404
│
├── api/
│   └── posts/
│       └── route.ts                   # GET /api/posts — paginated posts for infinite scroll
│
├── actions/                           # Server Actions ("use server")
│   ├── auth.ts                        # loginAction, signupAction, checkNotLoggedIn
│   ├── posts.ts                       # createPostAction, updatePostAction, deletePostAction
│   ├── comments.ts                    # addCommentAction (with revalidatePath)
│   └── profile.ts                     # updateProfileAction (with cookie refresh)
│
├── services/                          # Server-only data layer
│   ├── firebase.server.ts             # Firebase Admin initialization (singleton)
│   ├── auth.server.ts                 # Auth: signup, login, JWT sessions, cookies
│   ├── posts.server.ts                # CRUD + pagination + filtering + sorting
│   └── comments.server.ts             # Comments: get, add (with atomic commentCount)
│
├── schemas/                           # Zod validation schemas
│   ├── auth.schema.ts                 # LoginSchema, SignupSchema
│   ├── post.schema.ts                 # PostFormSchema (title, body)
│   └── profile.schema.ts             # ProfileSettingsSchema (name, email)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                 # Top navigation with responsive mobile menu
│   │   ├── Footer.tsx                 # Footer with copyright
│   │   └── Toast.tsx                  # Global toast notifications (Redux-driven)
│   ├── posts/
│   │   ├── PostCard.tsx               # Post preview card (grid item)
│   │   ├── PostList.tsx               # Responsive grid of PostCards
│   │   ├── PostForm.tsx               # Reusable form for create/edit (Zod validation)
│   │   ├── PostFilters.tsx            # Search, date range, sort, "My Posts" toggle
│   │   └── DeletePostButton.tsx       # Delete with confirmation modal
│   ├── comments/
│   │   ├── CommentList.tsx            # Top-level comments with threaded replies
│   │   ├── CommentItem.tsx            # Single comment with reply/expand controls
│   │   └── CommentForm.tsx            # Add comment/reply form
│   ├── profile/
│   │   └── ProfileSidebar.tsx         # Profile/Settings tab navigation
│   └── ui/                            # Generic UI primitives
│       ├── Button.tsx                 # Primary/secondary/danger variants
│       ├── Input.tsx                  # Labeled input with error display
│       ├── Textarea.tsx               # Labeled textarea with error display
│       ├── Modal.tsx                  # Confirmation dialog
│       ├── Spinner.tsx                # Loading spinner
│
├── store/                             # Redux Toolkit (client-side only)
│   ├── store.ts                       # Store factory (makeStore)
│   ├── hooks.ts                       # Typed useAppDispatch, useAppSelector
│   ├── provider.tsx                   # StoreProvider ("use client")
│   └── slices/
│       ├── postsSlice.ts              # Filter state: search text, myPostsOnly
│       └── uiSlice.ts                # Toast state: message + type
│
└── types/
    └── index.ts                       # User, Post, Comment, PostFilters interfaces

tests/
├── setup.ts                           # Jest-DOM matchers + Next.js mocks
├── test-utils.tsx                     # renderWithProviders helper (Redux wrapper)
├── schemas/                           # Schema validation tests
│   ├── auth.schema.test.ts
│   ├── post.schema.test.ts
│   └── comment.schema.test.ts
├── store/                             # Redux slice tests
│   ├── postsSlice.test.ts
│   └── uiSlice.test.ts
└── components/                        # Component rendering tests
    ├── PostCard.test.tsx
    ├── PostList.test.tsx
    └── CommentList.test.tsx
```

## Architecture

### Server vs Client Boundary

The app uses Next.js App Router's Server/Client Component model:

- **Server Components** (default) — pages and layouts fetch data directly from Firestore. No JavaScript is shipped to the browser for these.
- **Client Components** (`"use client"`) — interactive components that need hooks (state, effects, Redux, form actions). These are explicitly marked.
- **Server Actions** (`"use server"`) — form submissions (create/edit/delete) run on the server and can call Firestore directly.
- **Route Handlers** — the `/api/posts` endpoint serves paginated JSON for the infinite scroll fetcher.

### Authentication Flow

1. User signs up or logs in via Server Action.
2. Server creates a JWT token and sets it as an HTTP-only cookie (`session`).
3. The `(main)/layout.tsx` Server Component reads the cookie on every request and passes the user to `ClientShell`.
4. Protected pages call `requireUser()` which reads the cookie and redirects to `/auth/login` if absent.
5. Logout is a POST to `/auth/logout` route handler which clears the cookie.

### Data Flow

- **SSR**: Pages fetch data in Server Components (e.g., `getPosts()`, `getPost()`, `getComments()`).
- **Infinite scroll**: The home page loads 12 posts server-side, then `HomeClient` fetches more via `GET /api/posts?page=N` using `IntersectionObserver`.
- **Mutations**: Forms use `useActionState` with bound Server Actions. After mutation, `revalidatePath` refreshes server-cached data.
- **Filters**: Search and "My Posts" are client-side (Redux). Date range and sort order are URL search params that trigger server re-fetch.

### Firestore Collections

| Collection | Key Fields | Notes |
|---|---|---|
| `users` | `email`, `name`, `passwordHash`, `createdAt` | Passwords hashed with bcrypt |
| `posts` | `userId`, `authorName`, `title`, `body`, `commentCount`, `createdAt`, `updatedAt` | `commentCount` is atomically incremented |
| `comments` | `postId`, `parentId`, `userId`, `name`, `email`, `body`, `createdAt` | `parentId: null` = top-level; non-null = nested reply |

## Features

- **Authentication** — Sign up, log in, log out with JWT sessions
- **Posts** — Create, read, update, delete (owner only)
- **Comments** — Threaded/nested comment system with expand/collapse
- **Infinite scroll** — Loading triggered 200px before the bottom
- **Filters** — Text search (debounced), date range (24h/month/year/all), sort (newest/oldest/most commented), "My Posts" toggle
- **Profiles** — Own profile with sidebar (Profile/Settings tabs), public user profiles
- **Validation** — Dual-layer Zod validation (client-side on submit + server-side in actions)
- **Responsive** — Mobile-first responsive layout
- **Toast notifications** — Success/error feedback via Redux-driven toasts
