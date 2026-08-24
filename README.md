# Todo Application

A browser-based to-do list built with vanilla HTML, CSS, and JavaScript. Tasks are stored in `localStorage`, so they persist across page reloads. The UI includes a live clock, task counts, and filters for all, completed, and pending items.

## Features

- Add tasks from the input at the bottom of the card
- Mark a task complete or pending by clicking its text
- Delete a task with the trash icon
- Filter by **All**, **Completed**, or **Pending**
- Live clock and date at the top of the card
- Remaining task count for the current filter
- Refresh button to re-render the current list
- Persistence via `localStorage` (`tasks` key)

## Project structure

```
TodoApplication/
├── index.html          # Markup and script tags
├── css/
│   └── style.css       # Card layout and styles
└── js/
    ├── app.js          # Entry point, clock, DOM helpers
    ├── model.js        # Task data and localStorage
    ├── view.js         # Rendering the list and count
    └── controller.js   # User actions and filters
```

The JavaScript follows a simple MVC split:

| Layer        | File              | Responsibility                                      |
| ------------ | ----------------- | --------------------------------------------------- |
| Model        | `js/model.js`     | Create, toggle, delete, filter, and save tasks      |
| View         | `js/view.js`      | Render the list from a `<template>` and show counts |
| Controller   | `js/controller.js`| Wire buttons, filters, and refresh                  |
| App          | `js/app.js`       | Start the clock and initialize the controller       |

## How to run

This is a static front-end app. No build step or Node server is required.

1. Open `index.html` in a browser, or
2. Serve the folder with any static server, for example:

```bash
npx serve .
```

Then visit the URL shown in the terminal (typically `http://localhost:3000`).

## Usage

1. Type a task name in the input and click **+** to add it.
2. Click a task label to toggle completed (`✔`) vs pending (`○`).
3. Click the trash icon to remove a task.
4. Use the filter buttons to show all, completed, or pending tasks.
5. Click **⟳** to refresh the visible list.

Empty input is ignored; the add button does nothing until there is non-whitespace text.

## Task data

Each task is stored as:

```json
{
  "id": 1710000000000,
  "text": "Buy groceries",
  "completed": false
}
```

`id` is generated with `Date.now()` when the task is created.
