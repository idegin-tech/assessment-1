# React Developer Performance Assessment

Welcome! This project is designed to assess your skills in React, performance optimization, and modern UI development. Please read the instructions carefully and follow all requirements.

## Project Overview

This is a Next.js 15 application that displays a large list of tasks in a table. The UI uses [shadcn/ui](https://ui.shadcn.com/) components and colors. The application simulates a real-world scenario where you must handle, display, and update hundreds of tasks efficiently, with a beautiful and modern user interface.

## Your Task

You are required to:

- Optimize the application so that it remains smooth and responsive, even when displaying and updating 500+ tasks.
- Implement a table that lists all tasks (no pagination), with the following features:
  - A search input and a status filter dropdown above the table.
  - Each row should display: checkbox, name, status (dropdown), priority (dropdown), phase, date added, assignee, and more if desired.
  - Status and priority must be editable via dropdowns (using shadcn/ui only, no extra packages for these components).
  - The UI must use only shadcn/ui colors and components for consistency.
  - The table header should have a border-bottom and only show a shadow when the user scrolls down, with a smooth transition.
- The search and filter should be performed in-memory (client-side) for the loaded tasks.
- When a task's status or priority is updated, make a PUT API call to update that task on the server.
- The API endpoint `/api/tasks` must support GET (with a `limit` query param) and PUT (to update a task by id). The GET handler should generate up to the specified number of tasks in-memory.
- All types must be defined in `types/task.types.ts` and used consistently across the app and API.

## Performance Requirements

- The application must remain smooth and lag-free when displaying, searching, and updating 500+ tasks.
- You are allowed to install **only one** npm package (if needed) to help with performance optimization. Justify your choice in your PR.
- Do not use pagination or virtual scrolling unless you can justify it as your one allowed package.

## Evaluation Criteria

- **Performance:** The app must not lag when scrolling, searching, or updating tasks, even with 500+ tasks.
- **Code Quality:** Clean, maintainable, and idiomatic React/TypeScript code.
- **UI/UX:** The interface must be beautiful, modern, and consistent with shadcn/ui design principles.
- **Correctness:** All features must work as described, including API integration and in-memory filtering.
- **Type Safety:** All types must be defined and used consistently.
- **Technical Writing:** Your pull request should include a clear explanation of your performance optimizations and reasoning.

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <your-fork-url>
   cd assessment-1
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Open the app:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## API Details

- **GET `/api/tasks?limit=400`**: Returns an array of up to 400 generated tasks.
- **PUT `/api/tasks`**: Accepts a JSON body with `id` and updated fields to update a specific task.

## Dos and Don'ts

- **Do** use only shadcn/ui components and colors for the UI.
- **Do** keep all logic and types type-safe and consistent.
- **Do** optimize for performance and explain your approach in your PR.
- **Don't** use more than one npm package for optimization.
- **Don't** use pagination or virtual scrolling unless justified as your one allowed package.
- **Don't** use ChatGPT or any LLM to generate your solution (we will know).

## Submission

- When you are done, fork the repo and submit a pull request.
- In your PR, include a detailed explanation of your performance optimizations and any trade-offs or decisions you made.

---

Good luck! We look forward to reviewing your solution.
