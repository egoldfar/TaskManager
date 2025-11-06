<template>
  <div
    class="task-card"
    :style="{ borderColor: getTaskColor(task), backgroundColor: getTaskColor(task) + '20' }"
    @click="((showDetails = true), (selectedItem = task))"
  >
    <ShowDetails
      v-if="showDetails"
      :display="selectedItem"
      @OverlayClosed="((showDetails = false), (selectedItem = null))"
      @click.stop
    />
    <button
      v-if="task.currentStage !== 'Completed'"
      @click.stop="markCompleted(task.id)"
      class="mark-completed-btn"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="grey"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" ry="3"></rect>
      </svg>
    </button>
    <button v-else @click.stop="unmarkCompleted(task.id)" class="unmark-completed-btn">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="grey"
        stroke="grey"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="3" ry="3"></rect>
        <polyline points="8 12 11 16 17 7" stroke="white" fill="none" stroke-width="2.5"></polyline>
      </svg>
    </button>
    <div class="title-section">
      <h2>{{ task.title }}</h2>
      <p v-if="task.description">{{ task.description }}</p>
    </div>
    <div class="date-section">
      <div class="detail-item">
        <strong>Due Date:</strong> <br />
        {{ task.dueDate ? formatDate(task.dueDate) : 'No due date' }}
      </div>
    </div>
    <div class="status-section">
      <div class="detail-item">
        <strong>Status:</strong><br />
        {{ task.currentStage || 'To Do' }}
      </div>
    </div>
    <EditButtons @edit="editTask(task.title)" @delete="deleteTask(task.id)" @click.stop />
  </div>
</template>

<script lang="ts" setup>
import type { Task } from '@/types/Task'
import { format } from 'date-fns'
import EditButtons from './EditButtons.vue'
import { ref } from 'vue'
import ShowDetails from './ShowDetails.vue'
const showDetails = ref<boolean>(false)
const selectedItem = ref<Task | null>(null)

defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  (e: 'delete', id: number): void
  (e: 'mark-completed', id: number): void
  (e: 'unmark-completed', id: number): void
  (e: 'edit', title: string): void
}>()

function formatDate(date: Date): string {
  // Format date directly without timezone conversion
  return format(date, 'M/d/yyyy')
}

function getTaskColor(task: Task): string {
  if (task.currentStage === 'Completed') return '#10b981' // green
  if (task.priority === 'high') return '#ef4444' // red
  if (task.priority === 'medium') return '#f59e0b' // orange
  if (task.priority === 'low') return '#3b82f6' // blue
  return '#6b7280' // gray default
}

function deleteTask(taskId: number) {
  emit('delete', taskId)
}
function editTask(taskTitle: string) {
  emit('edit', taskTitle)
}

function markCompleted(taskId: number) {
  emit('mark-completed', taskId)
}

function unmarkCompleted(taskId: number) {
  emit('unmark-completed', taskId)
}
</script>

<style scoped>
.task-card {
  border: 2px solid;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
}
.title-section {
  margin-left: auto;
  width: 50%;
}
.date-section {
  width: 20%;
}
.status-section {
  width: 15%;
}
h2 {
  color: #001f3f;
  text-wrap: 300;
  font-size: 1.5rem;
}
.title-section p {
  color: #0a2540;
}
.edit-btns {
  display: flex;
  flex-direction: row;
  gap: 7%;
  background: none;
  border: none;
  cursor: pointer;
  text-align: right;
  float: right;
  width: 10%;
}
</style>
