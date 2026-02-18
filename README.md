# To-Do App

A modern Task Management application built with React, TypeScript, and Vite. This application allows users to create, edit, delete, and organize tasks with different statuses (Pending, In Progress, Completed).

## Features

- **Task Management**: Create, edit, and delete tasks
- **Task Status**: Organize tasks by status (Pending, In Progress, Completed)
- **Search**: Search tasks by title or description
- **Persistence**: Tasks are saved to localStorage automatically
- **Responsive Design**: Clean, modern UI matching Figma design specifications
- **Animations**: Subtle animations for better user experience

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS (no UI libraries)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Deployment

This project is configured for deployment on Vercel. Simply connect your repository to Vercel and it will automatically build and deploy.

## Project Structure

```
src/
├── components/       # React components
├── styles/           # CSS files
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── App.tsx           # Main app component
└── main.tsx          # Entry point
```

## Features Implementation

### Task List

- Displays tasks grouped by status (In Progress, Pending, Completed)
- Each category can be expanded/collapsed
- Shows task count for each category

### Add Task

- Form with title and description fields
- Validation to prevent empty tasks
- Automatically sets status to "Pending"

### Edit Task

- Edit task title and description
- Change task status via dropdown
- Status indicators with color coding

### Delete Task

- Confirmation dialog before deletion
- Smooth animation on removal

### Search

- Real-time search filtering
- Searches both title and description

### Persistence

- All tasks are saved to localStorage
- Tasks persist across browser sessions

## Styling

The application follows the Figma design with:

- Primary color: #0056B3
- Background: #F5F5F5
- Status colors:
  - Pending: Gray (#999999)
  - In Progress: Orange (#FF9800)
  - Completed: Green (#4CAF50)
