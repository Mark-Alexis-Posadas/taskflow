# TaskFlow: Full-Stack Kanban & Project Management System

TaskFlow is a SaaS-style project management application inspired by tools like Trello and Jira.
It demonstrates the ability to handle complex relational data structures using SQL and build highly interactive, modern user interfaces.

---

## 🚀 Tech Stack

* **Frontend:** Vite (React + TypeScript)
* **Backend:** Node.js (Express / Fastify)
* **Database:** PostgreSQL
* **ORM:** Prisma ORM
* **State Management:** Zustand
* **Data Fetching & Caching:** TanStack Query
* **UI Styling:** Tailwind CSS + shadcn/ui
* **Drag and Drop:** @hello-pangea/dnd
* **Authentication:** JWT / Clerk (optional)

---

## ✨ Key Features

### 🎯 Drag-and-Drop Interface

Seamless task movement across columns using `@hello-pangea/dnd`, enabling an intuitive Kanban-style workflow.

### ⚡ Optimistic UI Updates

Instant UI updates while syncing changes in the background using TanStack Query for a smooth user experience.

### 🧠 Complex Relational Data Modeling

Handles multi-layer relationships including workspaces, boards, columns, and tasks using a normalized SQL schema powered by Prisma.

### 🔐 Authentication System

Secure authentication and session management using JWT or third-party providers like Clerk.

---

## 📁 Project Structure

```
/client   → Vite + React frontend
/server   → Node.js backend (API)
/prisma   → Prisma schema & migrations
```

---

## 🧩 Architecture Overview

* Frontend communicates with the backend via REST or GraphQL APIs
* Backend handles business logic, authentication, and database operations
* Prisma ORM manages database queries and schema migrations
* TanStack Query handles caching, syncing, and optimistic updates on the client
