# Safe Effects Dashboard

A React + Vite project for Week 8, Day 2: React Effects & Lifecycle.

## Features
- One-second timer with `clearInterval` cleanup and a functional state updater.
- Live window-width display with a matching resize event listener cleanup.
- User selector using `AbortController`, loading, error and success states.
- Parent toggle mounts/unmounts the timer and width widgets.
- Root `React.StrictMode` to help reveal incomplete cleanup in development.

## Run locally
```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
```

## Test the activity
1. Watch the timer count beyond 5.
2. Resize the browser and watch the width update.
3. Hide the live widgets. The timer and resize listener should clean up.
4. Show them again. They mount and start fresh.
5. Change users quickly. Previous fetch requests are aborted during cleanup.
6. Open DevTools Console to see setup, cleanup, completion and cancellation logs.

The user details demo uses the public JSONPlaceholder API and needs an internet connection.
