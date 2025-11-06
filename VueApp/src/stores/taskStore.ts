import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Task, type Stage } from '@/types/Task'

export const useTaskStore = defineStore('tasks', () => {
  // State
  const tasks = ref<Task[]>([
    new Task({
      title: 'Complete Vue Project',
      description: 'Finish building the task management app',
      dueDate: new Date(2025, 10, 15), // month 10 = November (0-indexed)
      priority: 'high',
      currentStage: 'In Progress',
    }),
    new Task({
      title: 'Review TypeScript Documentation',
      description: 'Go through advanced TypeScript patterns',
      dueDate: new Date(2025, 10, 1), // month 10 = November
      priority: 'medium',
      currentStage: 'To Do',
    }),
    new Task({
      title: 'Update Portfolio Website',
      description: 'Add recent projects to portfolio',
      dueDate: new Date(2025, 10, 30), // month 10 = November
      priority: 'low',
      currentStage: 'To Do',
    }),
    new Task({
      title: 'Learn Pinia State Management',
      description: 'Study Pinia for Vue 3 state management',
      dueDate: new Date(2025, 9, 25), // month 9 = October
      priority: 'high',
      currentStage: 'Completed',
    }),
    new Task({
      title: 'Organize Workspace',
      currentStage: 'To Do',
    }),
  ])

  // Getters
  const completedTasks = computed(() =>
    tasks.value.filter((task) => task.currentStage === 'Completed'),
  )

  const pendingTasks = computed(() =>
    tasks.value.filter((task) => task.currentStage !== 'Completed'),
  )

  const tasksByPriority = computed(() => ({
    high: tasks.value.filter((task) => task.priority === 'high'),
    medium: tasks.value.filter((task) => task.priority === 'medium'),
    low: tasks.value.filter((task) => task.priority === 'low'),
    undefined: tasks.value.filter((task) => task.priority === undefined),
  }))
  const tasksByStage = computed(() => ({
    Completed: tasks.value.filter((task) => task.currentStage === 'Completed'),
    'In Progress': tasks.value.filter((task) => task.currentStage === 'In Progress'),
    'To Do': tasks.value.filter((task) => task.currentStage === 'To Do'),
  }))

  // Actions
  function addTask(taskData: {
    title: string
    description?: string
    dueDate?: Date
    priority?: 'low' | 'medium' | 'high'
    currentStage: Stage
  }) {
    const newTask = new Task(taskData)
    tasks.value.push(newTask)
  }

  function deleteTask(taskId: number) {
    const index = tasks.value.findIndex((task) => task.id === taskId)
    if (index !== -1) {
      tasks.value.splice(index, 1)
    }
  }

  function updateTaskStage(taskId: number, newStage: Stage) {
    const task = tasks.value.find((task) => task.id === taskId)
    if (task) {
      task.currentStage = newStage
    }
  }

  function updateTask(updates: Partial<Task>, taskId?: number, title?: string) {
    let task: Task | undefined = undefined
    if (taskId !== undefined) {
      task = tasks.value.find((task) => task.id === taskId)
    } else if (title !== undefined) {
      task = tasks.value.find((task) => task.title === title)
    }
    if (task) {
      task.title = updates.title ?? task.title
      task.description = updates.description ?? task.description
      task.dueDate = updates.dueDate ?? task.dueDate
      task.priority = updates.priority ?? task.priority
      task.currentStage = updates.currentStage ?? task.currentStage
    }
  }

  return {
    // State
    tasks,
    // Getters
    completedTasks,
    pendingTasks,
    tasksByPriority,
    tasksByStage,
    // Actions
    addTask,
    deleteTask,
    updateTaskStage,
    updateTask,
  }
})
