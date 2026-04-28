# TaskFlow: Full-Stack Kanban & Project Management System

TaskFlow is a SaaS-style project management application inspired by tools like Trello and Jira.  
It demonstrates the ability to handle complex relational data structures using SQL and build highly interactive, modern user interfaces.

---

## 🚀 Tech Stack

- **Frontend & Fullstack Framework:** Next.js (App Router)
- **Database:** PostgreSQL
- **ORM:** Prisma ORM (or Drizzle ORM alternative)
- **State Management:** Zustand
- **Data Fetching & Caching:** TanStack Query
- **UI Styling:** Tailwind CSS + shadcn/ui
- **Drag and Drop:** @hello-pangea/dnd
- **Authentication:** NextAuth.js or Clerk

---

## ✨ Key Features

### 🎯 Drag-and-Drop Interface

Seamless task movement across columns using `@hello-pangea/dnd`, enabling an intuitive Kanban-style workflow.

### ⚡ Optimistic UI Updates

Instant UI updates while syncing changes in the background using TanStack Query for a smooth user experience.

### 🧠 Complex Relational Data Modeling

Handles multi-layer relationships including workspaces, boards, columns, and tasks using a normalized SQL schema.

### 🔐 Authentication System

Secure authentication and session management using NextAuth.js or Clerk integration.
