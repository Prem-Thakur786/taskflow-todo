# TaskFlow — To-Do List App

A clean, minimal, and responsive To-Do List app built with **React** and **Tailwind CSS v4**.

![TaskFlow Preview](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

## Features

- Add, complete, and delete tasks
- Filter tasks by **All**, **Active**, and **Done**
- Progress bar showing completion percentage
- Clear all completed tasks at once
- Tasks persist via **localStorage** — no backend needed
- Smooth animations and hover interactions
- Fully responsive layout

## Tech Stack

| Tool | Version |
|------|---------|
| React | 19 |
| Tailwind CSS | 4 |
| Vite | 8 |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx        # App title and branding
│   ├── TodoForm.jsx      # Task input form
│   ├── FilterButtons.jsx # All / Active / Done filters
│   ├── TodoList.jsx      # Renders list of tasks
│   ├── TodoItem.jsx      # Individual task card
│   └── EmptyState.jsx    # Empty state illustration
├── hooks/
│   └── useLocalStorage.js  # Persistent state hook
├── pages/
│   └── Home.jsx          # Main page with all logic
├── App.jsx
├── main.jsx
└── index.css
```

## License

MIT
