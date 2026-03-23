# SolidJS Todo App - Full Stack

A full-stack Todo application built with SolidJS frontend and Hono backend API.

## Features

- ✅ Create, Read, Update, Delete todos
- ✅ Toggle todo completion status
- ✅ Real-time updates with API integration
- ✅ Modern, responsive UI with gradient design
- ✅ In-memory data storage (for demo purposes)

## Tech Stack

**Frontend:**
- SolidJS (reactive UI framework)
- Vite (build tool)
- TypeScript

**Backend:**
- Hono (fast web framework)
- Node.js
- TypeScript

## Project Structure

```
solidjs-todo/
├── server/              # Backend API
│   ├── routes/         # API routes
│   ├── store/          # In-memory data store
│   └── index.ts        # Server entry point
├── src/                 # Frontend
│   ├── components/     # SolidJS components
│   ├── hooks/          # Custom hooks
│   └── styles/         # CSS styles
└── package.json
```

## Installation

```bash
# Install dependencies
npm install
```

## Running the App

```bash
# Start both frontend and backend
npm run dev

# Or run separately:
npm run dev:server  # Backend on http://localhost:3001
npm run dev:client  # Frontend on http://localhost:5173
```

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Building for Production

```bash
npm run build
npm run preview
```