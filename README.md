# Dynamic Dashboard (React)

This is a small React app that builds a dashboard dynamically from a JSON file. You can add and remove widgets per category and search across all widgets. State persists locally using `localStorage`.

## Features
- Load initial dashboard from `src/data/dashboard.json`.
- Add widget to specific category (modal form).
- Remove widget from a category.
- Global search across all widgets.
- State persists in the browser via `localStorage`.

## Tech
- React + Vite (recommended)
- Redux Toolkit for state management
- localStorage for persistence

## Install and run
1. Create a new Vite React app if you haven't already:
   ```bash
   npm create vite@latest my-dashboard --template react
   cd my-dashboard
   ```
2. Replace the `src/` folder contents with the files provided.
3. Install dependencies:
   ```bash
   npm install @reduxjs/toolkit react-redux uuid
   ```
4. Start dev server:
   ```bash
   npm run dev
   ```
5. Open the app in the browser (Vite will print the URL, usually `http://localhost:5173`).
