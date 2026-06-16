# NoteSpace — Full-Stack Notes Management App

A full-stack Notes Management application built as a monorepo.

- **Frontend**: Next.js 14 (App Router) + Tailwind CSS — runs on port **3000**
- **Backend**: Node.js + Express.js + Mongoose — runs on port **5000**
- **Database**: MongoDB (local) — database name: `notesdb`

---

## Repository Structure

```
fullstacktask/
├── backend/
│   ├── controllers/
│   │   └── noteController.js     # Route handler logic
│   ├── models/
│   │   └── Note.js               # Mongoose schema & model
│   ├── routes/
│   │   └── notes.js              # Route definitions for /api/notes
│   ├── app.js                    # Express setup, middleware, routes
│   ├── server.js                 # DB connection + server start
│   ├── .env                      # Environment variables
│   └── package.json
│
├── frontend/
│   ├── app/
│   │   ├── layout.js             # Root layout (Navbar + Footer)
│   │   ├── page.js               # Redirects / → /notes
│   │   └── notes/
│   │       ├── page.js           # Notes list page
│   │       ├── new/
│   │       │   └── page.js       # Create note page
│   │       └── [id]/
│   │           ├── page.js       # View note page
│   │           └── edit/
│   │               └── page.js   # Edit note page
│   ├── components/
│   │   ├── Navbar.jsx            # Top navigation bar
│   │   ├── NoteCard.jsx          # Individual note card with pin, dates
│   │   ├── NoteForm.jsx          # Reusable create/edit form
│   │   ├── SearchBar.jsx         # Debounced search input
│   │   ├── DeleteModal.jsx       # Confirmation modal before deleting
│   │   └── EmptyState.jsx        # UI shown when no notes exist
│   ├── hooks/
│   │   └── useNotes.js           # Custom hook — fetches + searches notes
│   ├── lib/
│   │   └── api.js                # All fetch calls to the backend API
│   ├── .env.local                # Frontend environment variables
│   └── package.json
│
├── core/
│   └── buggy-code/
│       └── debugging-assignment.js   # Express app with 16 bugs fixed
│
└── README.md
```

---

## File Descriptions

### Backend

| File | Purpose |
|------|---------|
| `server.js` | Entry point. Connects to MongoDB then starts the Express server. |
| `app.js` | Creates the Express app, registers CORS + JSON middleware, mounts the notes router. |
| `models/Note.js` | Mongoose schema with `title`, `content`, `pinned` fields and auto `createdAt`/`updatedAt` timestamps. |
| `routes/notes.js` | Maps HTTP methods + URL paths to controller functions. |
| `controllers/noteController.js` | Contains all business logic — get, search, create, update, toggle pin, delete. |
| `.env` | Stores `PORT` and `MONGO_URI`. Never committed to version control. |

### Frontend

| File | Purpose |
|------|---------|
| `app/layout.js` | Wraps every page with the `<Navbar>` and `<Footer>`. Imports global styles and the Inter font. |
| `app/page.js` | Root route — immediately redirects to `/notes`. |
| `app/notes/page.js` | Lists all notes in a responsive grid. Includes search bar and note count. |
| `app/notes/new/page.js` | Form page to create a new note. On success redirects to `/notes`. |
| `app/notes/[id]/page.js` | Detail view of a single note. Shows full content, timestamps, pin button, edit/delete actions. |
| `app/notes/[id]/edit/page.js` | Pre-populated form to edit an existing note. On success redirects back to the note. |
| `components/Navbar.jsx` | Sticky top bar with the NoteSpace brand logo and navigation links. |
| `components/NoteCard.jsx` | Card showing note title, content preview, created date, updated date, pin toggle, and pinned badge. |
| `components/NoteForm.jsx` | Controlled form with validation for title and content fields. Used for both create and edit. |
| `components/SearchBar.jsx` | Search input with clear button. Sends value up via `onChange` prop. |
| `components/DeleteModal.jsx` | Accessible modal dialog (ESC to close, focus trap on cancel button) confirming note deletion. |
| `components/EmptyState.jsx` | Shown when the notes list is empty — different messages for no notes vs no search results. |
| `hooks/useNotes.js` | Fetches all notes or search results. Manages loading, error state, and 300 ms debounce on search. |
| `lib/api.js` | Thin fetch wrapper functions: `getAllNotes`, `searchNotes`, `getNoteById`, `createNote`, `updateNote`, `togglePin`, `deleteNote`. |
| `.env.local` | Stores `NEXT_PUBLIC_API_URL` pointing to the backend. |

---

## Component Libraries & Tools

| Library | Version | Used For |
|---------|---------|----------|
| **Next.js** | 14 | React framework, App Router, server/client components |
| **Tailwind CSS** | 3 | All styling — utility-first CSS |
| **React** | 18 | UI component model, hooks |
| **Express** | 4 | Backend HTTP server and routing |
| **Mongoose** | 9 | MongoDB ODM — schema, model, queries |
| **dotenv** | 16 | Loads `.env` variables into `process.env` |
| **cors** | 2 | Allows the frontend (port 3000) to call the backend (port 5000) |
| **nodemon** | 3 | Auto-restarts the backend server on file changes (dev only) |

> No external UI component library is used. All components are custom-built with Tailwind CSS.

---

## API Reference

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/search?q=term` | Search notes by title or content |
| GET | `/api/notes/:id` | Get a single note by ID |
| POST | `/api/notes` | Create a new note |
| PUT | `/api/notes/:id` | Update a note's title and content |
| PATCH | `/api/notes/:id/pin` | Toggle the pinned status of a note |
| DELETE | `/api/notes/:id` | Delete a note |

### GET `/api/notes`
Returns all notes sorted by pinned (descending) then `updatedAt` (descending).

```json
[
  {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "title": "My first note",
    "content": "Hello world",
    "pinned": false,
    "createdAt": "2024-06-01T10:00:00.000Z",
    "updatedAt": "2024-06-01T10:00:00.000Z"
  }
]
```

### GET `/api/notes/search?q=term`
Case-insensitive search across both `title` and `content`. Returns same shape as above.

### GET `/api/notes/:id`
Returns a single note or `404` if not found.

```json
{ "error": "Note not found." }
```

### POST `/api/notes`
**Body:**
```json
{ "title": "Shopping list", "content": "Milk, eggs, bread" }
```
Returns `201` with the created note, or `400` if title/content is missing.

### PUT `/api/notes/:id`
**Body:**
```json
{ "title": "Updated title", "content": "Updated content" }
```
Returns `200` with the updated note, or `404` if not found.

### PATCH `/api/notes/:id/pin`
No body required. Flips `pinned` from `true` → `false` or vice versa.
Returns `200` with the updated note.

### DELETE `/api/notes/:id`
Returns `200` on success:
```json
{ "message": "Note deleted successfully." }
```

---

## How to Run

### Prerequisites
- **Node.js** v18+ — [nodejs.org](https://nodejs.org)
- **MongoDB** running locally on port `27017`
  - Download: [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
  - Start: run `mongod` in a terminal, or start it via Windows Services

---

### 1. Install dependencies

**Backend:**
```bash
cd fullstacktask/backend
npm install
```

**Frontend:**
```bash
cd fullstacktask/frontend
npm install
```

---

### 2. Environment variables

**`backend/.env`** (already present):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/notesdb
```

**`frontend/.env.local`** (already present):
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

### 3. Run the backend

Open a terminal:
```bash
cd fullstacktask/backend
npm run dev
```

Expected output:
```
Connected to MongoDB
Server running on http://localhost:5000
```

---

### 4. Run the frontend

Open a second terminal:
```bash
cd fullstacktask/frontend
npm run dev
```

Expected output:
```
▲ Next.js 14.x.x
- Local: http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Core Task — Bug Fixes (`debugging-assignment.js`)

The file `core/buggy-code/debugging-assignment.js` is a standalone Express app that contained **16 bugs**. All have been fixed with inline comments.

**To run it:**
```bash
cd fullstacktask/core/buggy-code
npm init -y
npm install express
node debugging-assignment.js
```
Server starts on `http://localhost:3000`.

| # | Route | Bug | Fix |
|---|-------|-----|-----|
| 1 | `GET /users` | `userList` (undeclared variable) | Changed to `allUsers` |
| 2 | `GET /users/:id` | String param `===` number id always fails | Parsed with `Number()` |
| 3 | `getUserById()` | Missing `return` statement | Added `return user` |
| 4 | `GET /notes/count` | `notes.lenght` typo | Fixed to `notes.length` |
| 5 | `GET /external-data` | Missing `await` on async call | Added `await` |
| 6 | `GET /notes` | `notes = []` assigns instead of comparing | Changed to `notes.length === 0` |
| 7 | `POST /notes` | `generateNoteId` referenced, not called | Changed to `generateNoteId()` |
| 8 | `POST /notes` | `newId` computed once at module load | Moved inside handler |
| 9 | `POST /notes` | `!title && !content` misses single missing field | Changed `&&` to `\|\|` |
| 10 | `DELETE /notes/:id` | String vs number id; no 404 guard | Parsed id, added guard |
| 11 | `PUT /users/:id` | `username` undefined variable used | Changed to `name` |
| 12 | `GET /user-notes/:userId` | `n.userId = userId` assignment in filter | Changed to `===` |
| 13 | `POST /login` | `\|\|` lets either field match alone | Changed to `&&` |
| 14 | `GET /profile/:id` | `.filter` returns array, `.name` is undefined | Changed to `.find` |
| 15 | `POST /sum` | String concatenation instead of addition | Wrapped with `Number()` |
| 16 | `app.listen` | Log says port 5000 but listens on 3000 | Used a `PORT` constant |
