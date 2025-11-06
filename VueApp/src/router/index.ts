import { createRouter, createWebHistory } from 'vue-router'
import DashboardPage from '@/pages/DashboardPage.vue'
import NotesPage from '@/pages/NotesPage.vue'
import GoalsPage from '@/pages/GoalsPage.vue'
import TasksPage from '@/pages/TasksPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardPage,
    },
    {
      path: '/notes',
      name: 'notes',
      component: NotesPage,
    },
    {
      path: '/goals',
      name: 'goals',
      component: GoalsPage,
    },    
    {
      path: '/tasks',
      name: 'tasks',
      component: TasksPage,
    },
  ],
})

export default router
