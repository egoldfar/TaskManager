<template>
  <div v-if="display" id="Overlay">
    <figure id="show-details">
      <div id="OverlayClose" @click="closeOverlay">&times;</div>
      <div class="show-details-container">
        <div v-if="isGoal(display)">
          <h2>{{ display.title }}</h2>
          <p><strong>Start Date:</strong> {{ display.startDate || 'N/A' }}</p>
          <p><strong>Target Date:</strong> {{ display.targetDate || 'N/A' }}</p>
          <p><strong>Completed:</strong> {{ display.completed ? 'Yes' : 'No' }}</p>
          <h3 style="font-size:1.125rem;  text-decoration: underline;">Milestones:</h3>
          <ul>
            <li v-for="(milestone, index) in display.milestones" :key="index">
              <strong>{{ milestone.title }}</strong> - {{ milestone.done ? 'Done' : 'Not Done' }}
            </li>
          </ul>
        </div>
        <div v-else-if="isTask(display)">
          <h2>{{ display.title }}</h2>
          <p><strong>Description:</strong> {{ display.description || 'N/A' }}</p>
          <p>
            <strong>Due Date:</strong>
            {{ display.dueDate ? display.dueDate.toDateString() : 'N/A' }}
          </p>
          <p><strong>Current Stage:</strong> {{ display.currentStage || 'N/A' }}</p>
          <p>
            <strong>Priority:</strong>
            {{
              display.priority
                ? display.priority.charAt(0).toUpperCase() + display.priority.slice(1)
                : 'N/A'
            }}
          </p>
        </div>
        <div v-else-if="isNote(display)">
          <h2>{{ display.Title }}</h2>
          <p><strong>Content:</strong></p>
          <p>{{ display.Content }}</p>
        </div>
      </div>
    </figure>
  </div>
</template>

<script lang="ts" setup>
import type { Goal } from '@/types/Goal'
import type { Task } from '@/types/Task'
import type { Note } from '@/types/Note'

const emit = defineEmits(['FormSubmitted', 'OverlayClosed'])

defineProps<{
  display: Goal | Task | Note | null
}>()
function isGoal(obj: unknown): obj is Goal {
  return (
    obj !== null &&
    typeof obj === 'object' &&
    'title' in obj &&
    typeof obj.title === 'string' &&
    'milestones' in obj &&
    Array.isArray(obj.milestones) &&
    obj.milestones.every(
      (m: unknown) =>
        m !== null &&
        typeof m === 'object' &&
        'title' in m &&
        typeof m.title === 'string' &&
        'done' in m &&
        typeof m.done === 'boolean',
    ) &&
    'completed' in obj &&
    typeof obj.completed === 'boolean' &&
    (!('startDate' in obj) || obj.startDate === undefined || typeof obj.startDate === 'string') &&
    (!('targetDate' in obj) || obj.targetDate === undefined || typeof obj.targetDate === 'string')
  )
}
function isTask(obj: unknown): obj is Task {
  return (
    obj !== null &&
    typeof obj === 'object' &&
    'title' in obj &&
    typeof obj.title === 'string' &&
    'currentStage' in obj &&
    typeof obj.currentStage === 'string' &&
    (!('dueDate' in obj) || obj.dueDate === undefined || obj.dueDate instanceof Date) &&
    (!('description' in obj) ||
      obj.description === undefined ||
      typeof obj.description === 'string') &&
    (!('priority' in obj) ||
      obj.priority === undefined ||
      ['low', 'medium', 'high'].includes(obj.priority as string))
  )
}
function isNote(obj: unknown): obj is Note {
  return (
    obj !== null &&
    typeof obj === 'object' &&
    'Title' in obj &&
    typeof obj.Title === 'string' &&
    'Content' in obj &&
    typeof obj.Content === 'string' &&
    'Color' in obj &&
    typeof obj.Color === 'string'
  )
}
function closeOverlay() {
  emit('OverlayClosed')
}
</script>

<style scoped>
#Overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(92, 87, 87, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
#Overlay figure {
  margin: 0;
  background: #fff;
  padding: 1em;
  border-radius: 8px;
  position: relative;
  max-width: 35%;
}
#OverlayClose {
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
  width: 1.75rem;
  height: 1.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  line-height: 1;
  color: #fafafa;
  background-color: red;
  cursor: pointer;
  user-select: none;
  border-radius: 0.4rem;
  padding-bottom: 0.35rem;
}

.show-details-container {
  background-color: #f9fffd;
  border: 1px solid #d5f5ec;
  padding: 1rem;
  width: 100%;
  max-height: 30rem;
  overflow: scroll;
}
h2 {
  color: rgb(63, 181, 148);
  font-size: larger;
  margin-bottom: 1rem;
  text-decoration: dashed underline;
}
</style>
