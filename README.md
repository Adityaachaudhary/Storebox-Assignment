# File Explorer

A VS Code-style file explorer built with React and plain CSS.

## Features
- Create files and folders at root or inside any folder
- Rename files and folders (click "Rename" or double-click the name)
- Delete files and folders
- Infinitely nested folder structure
- Keyboard support: `Enter` to confirm, `Escape` to cancel

## Tech Stack
- React 18 (JavaScript)
- Plain CSS (no UI libraries)
- No file-tree libraries used (built from scratch)

## Setup & Run

```bash
npm install
npm start
```

App runs at http://localhost:3000

## Build for production

```bash
npm run build
```

## Usage

- **+ New File / + New Folder** — Creates at root level
- **Hover over any item** — Shows Rename and Delete buttons
- **Hover over a folder** — Also shows "+ File" and "+ Folder" buttons to add inside
- **Double-click a name** — Inline rename
- **Click ▾/▸** — Expand/collapse folders
