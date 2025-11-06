<template>
  <ShowDetails v-if="details" :display="selectedItem" @OverlayClosed="closeDetails" />
  <div
    class="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-xl h-full flex flex-col justify-between"
  >
    <div>
      <div class="flex items-center gap-3 mb-4">
        <div
          class="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center"
        >
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            ></path>
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8.5 15h7"
            ></path>
          </svg>
        </div>
        <div>
          <h3 class="text-lg font-bold text-gray-900">
            {{ isToday ? "Today's Tasks" : formatDateHeader(selectedDate) }}
          </h3>
          <p class="text-xs text-gray-600">{{ formatDate(selectedDate) }}</p>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="bg-white/60 backdrop-blur-sm rounded-xl border border-white/50 p-3 mb-4">
        <div class="flex justify-center gap-4">
          <div class="text-center">
            <div class="text-2xl font-bold text-emerald-600">{{ todaysTasks.length }}</div>
            <div class="text-sm text-gray-600">
              {{ isToday ? 'Tasks Today' : 'Tasks' }}
            </div>
          </div>
          <div
            v-if="todaysGoals && todaysGoals.starts.length + todaysGoals.targets.length > 0"
            class="text-center border-l border-emerald-200 pl-4"
          >
            <div class="text-2xl font-bold text-amber-600">
              {{ todaysGoals.starts.length + todaysGoals.targets.length }}
            </div>
            <div class="text-sm text-gray-600">
              {{ isToday ? 'Goals Today' : 'Goals' }}
            </div>
          </div>
        </div>
      </div>

      <div
        v-if="
          todaysTasks.length ||
          (todaysGoals && todaysGoals.starts.length + todaysGoals.targets.length > 0)
        "
        class="space-y-3 max-h-96 overflow-y-auto"
      >
        <!-- Tasks -->
        <div
          v-for="task in todaysTasks"
          :key="task.id"
          @click="showDetails(task)"
          class="bg-white/80 backdrop-blur-sm rounded-xl border border-white/50 p-3 cursor-pointer hover:bg-white hover:shadow-md transition-all duration-200 hover:scale-[1.02]"
        >
          <div class="flex items-start gap-3">
            <div
              class="w-3 h-3 rounded-full flex-shrink-0 mt-1"
              :style="{ backgroundColor: getTaskColor(task) }"
            ></div>
            <div class="flex-1 min-w-0">
              <div class="font-semibold text-sm text-gray-900 truncate mb-1">{{ task.title }}</div>
              <!-- <div class="text-xs text-gray-600 mb-1">{{ formatTime(task.start) }}</div> -->
              <div
                v-if="getDisplayStatus(task)"
                class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                :class="getStatusClasses()"
                :style="getRoleStyle(task)"
              >
                {{ getDisplayStatus(task) }}
              </div>
            </div>
          </div>
        </div>

        <!-- Goals starting today -->
        <div
          v-for="goal in todaysGoals?.starts"
          :key="`goal-start-${goal.id}`"
          @click="showDetails(goal)"
          class="bg-white/80 backdrop-blur-sm rounded-xl border border-white/50 p-3"
        >
          <div class="flex items-start gap-3">
            <div
              class="w-3 h-3 rounded-full flex-shrink-0 mt-1"
              :style="{ backgroundColor: getGoalColor(goal) }"
            ></div>
            <div class="flex-1 min-w-0">
              <div class="font-semibold text-sm text-gray-900 truncate mb-1">
                {{ goal.title }} Goal
              </div>
              <div
                class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border"
                :style="getGoalStyle(goal)"
              >
                Start Date
              </div>
            </div>
          </div>
        </div>

        <!-- Goals with target date today -->
        <div
          v-for="goal in todaysGoals?.targets"
          :key="`goal-target-${goal.id}`"
          @click="showDetails(goal)"
          class="bg-white/80 backdrop-blur-sm rounded-xl border border-white/50 p-3"
        >
          <div class="flex items-start gap-3">
            <div
              class="w-3 h-3 rounded-full flex-shrink-0 mt-1"
              :style="{ backgroundColor: getGoalColor(goal) }"
            ></div>
            <div class="flex-1 min-w-0">
              <div class="font-semibold text-sm text-gray-900 truncate mb-1">
                {{ goal.title }} Goal
              </div>
              <div
                class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border"
                :style="getGoalStyle(goal)"
              >
                Target Completion
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-6">
        <div
          class="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-2"
        >
          <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            ></path>
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8.5 15h7"
            ></path>
          </svg>
        </div>
        <p class="text-sm text-gray-500 font-medium">
          {{ isToday ? 'No tasks today' : 'No tasks on this day' }}
        </p>
      </div>
    </div>

    <!-- Color Legend always at bottom -->
    <div class="mt-4 pt-4 border-t border-emerald-200">
      <TaskPriorityKey :goals="true" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns'
import { computed, ref } from 'vue'
import type { Task } from '@/types/Task'
import type { Goal } from '@/types/Goal'
import TaskPriorityKey from './TaskPriorityKey.vue'
import ShowDetails from './ShowDetails.vue'

interface Props {
  todaysTasks: Task[]
  todaysGoals?: { starts: Goal[]; targets: Goal[] }
  selectedDate: Date
}

const props = defineProps<Props>()
const details = ref<boolean>(false)
const selectedItem = ref<Goal | Task | null>(null)

// Check if selected date is today
const isToday = computed(() => {
  const today = new Date()
  const selected = props.selectedDate
  return today.toDateString() === selected.toDateString()
})

function getTaskColor(task: Task): string {
  if (task.currentStage === 'Completed') return '#10b981' // green
  if (task.priority === 'high') return '#ef4444' // red
  if (task.priority === 'medium') return '#f59e0b' // orange
  if (task.priority === 'low') return '#3b82f6' // blue
  return '#6b7280' // gray default
}

function formatDate(date: Date) {
  return format(date, 'EEEE, MMMM do')
}

function formatDateHeader(date: Date) {
  return format(date, 'MMMM d, yyyy')
}

function getDisplayStatus(task: Task) {
  if (!task) return null
  return task.currentStage
}

function getStatusClasses() {
  return 'border'
}

function getRoleStyle(task: Task) {
  if (task.currentStage === 'To Do') {
    const color = '#E03C32'
    return {
      backgroundColor: color + '20',
      color: color,
      borderColor: color + '40',
    }
  } else if (task.currentStage === 'In Progress') {
    const color = '#FFD301'
    return {
      backgroundColor: color + '20',
      color: color,
      borderColor: color + '40',
    }
  } else if (task.currentStage === 'Completed') {
    const color = '#00A304'
    return {
      backgroundColor: color + '20',
      color: color,
      borderColor: color + '40',
    }
  }
  return {}
}

function getGoalColor(goal: Goal): string {
  return goal.completed ? '#FFD700' : '#C0C0C0' // gold if completed, silver otherwise
}

function getGoalStyle(goal: Goal) {
  const color = goal.completed ? '#FFD700' : '#C0C0C0'
  return {
    backgroundColor: color + '20',
    color: '#000',
    borderColor: color + '40',
  }
}
function showDetails(item: Goal | Task) {
  details.value = true
  selectedItem.value = item
}
function closeDetails() {
  details.value = false
  selectedItem.value = null
}
</script>
