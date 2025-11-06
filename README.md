# VueApp - Task & Goal Management System

A comprehensive Vue 3 + TypeScript application for managing tasks, goals, and notes with an integrated calendar view.

## Features

### Tasks
- **Create, edit, and delete tasks** with title, description, due date, and priority level (Low, Medium, High)
- **Task stages**: Track tasks through To Do, In Progress, and Completed states
- **Task list view** with filtering by stage and priority, and sorting by due date
- **Task details overlay** to view comprehensive task information

### Goals
- **Create and manage goals** with start dates, target dates, and milestones
- **Milestone tracking**: Break down goals into smaller milestones with completion status
- **Add/delete milestones** while editing goals (automatically closes form if all milestones are deleted)
- **Progress tracking**: Goals show completion percentage based on milestone completion
- **Goal visualization**: Goals display on the calendar at their start and target dates with color coding (silver for pending, gold for completed)

### Notes
- **Create color-coded notes** with title and content
- **Multiple color options** for visual organization
- **View notes** in a dedicated view

### Calendar
- **Interactive calendar view** with day, week, and month views
- **Date picker navigation** for easy month/year selection
- **Task events** displayed on calendar dates (time removed, date only shown)
- **Goal milestones** shown on calendar at start and target dates
- **Today's tasks panel** showing tasks and goals due on the selected date with count summaries

### Dashboard
- **Overview page** combining all major features
- **Quick access** to goals, tasks, and calendar

## Technology Stack

- **Frontend**: Vue 3 with Composition API and TypeScript
- **State Management**: Pinia
- **Calendar**: FullCalendar v6
- **Date Handling**: date-fns
- **Build Tool**: Vite
- **Styling**: Scoped CSS

## Project Structure

```
src/
 components/          # Vue components (forms, cards, panels)
 pages/              # Page components (Dashboard, Calendar, Tasks, etc.)
 stores/             # Pinia stores (taskStore, goalStore, etc.)
 types/              # TypeScript type definitions (Task, Goal, Note)
 router/             # Vue Router configuration
 assets/             # Styles and static assets
 App.vue             # Root component
```

## Key Components

- **CalendarView**: Main calendar with navigation and event display
- **NewTask/NewGoal/NewNote**: Forms for creating and editing items
- **TaskList**: Filtered and sortable list of tasks
- **TodaysTasksPanel**: Sidebar showing items for selected date
- **ShowDetails**: Overlay modal for viewing item details
- **TaskPriorityKey**: Legend showing color coding for task priorities and goals

## Getting Started

### Setup

```sh
npm install
```

### Development

```sh
npm run dev
```

### Build

```sh
npm run build
```

### Type Check

```sh
npm run type-check
```

## Data Features

- **Timezone handling**: All dates stored in local time to prevent timezone offset issues
- **Reactive state management**: Real-time updates across all views
- **Type safety**: Full TypeScript support with type guards for runtime validation
- **Computed properties**: Efficient filtering and sorting of data

## Calendar Features

- Date navigation with arrow buttons and date picker
- All-day events for tasks and goals
- Visual distinction between task priority levels and goal completion status
- Real-time updates when tasks/goals are modified
