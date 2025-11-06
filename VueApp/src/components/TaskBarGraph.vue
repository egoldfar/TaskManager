<template>
  <div class="bar-graph-container">
    <h2>{{ props.graphBy === 'stage' ? 'Tasks by Stage' : 'Tasks by Priority' }}</h2>
    <div class="graph-with-axis">
      <div class="y-axis">
        <div class="y-label" v-for="i in yAxisConfig.tickCount" :key="i">
          {{ getYAxisLabel(i) }}
        </div>
      </div>
      <div class="bar-graph">
        <div
          class="bar"
          v-for="(value, key) in data"
          :key="key"
          :style="{ height: getHeight(value), backgroundColor: getColor(key) }"
        ></div>
      </div>
    </div>
    <div class="color-key">
      <div class="key-item" v-for="(value, key) in data" :key="key">
        <div class="color-box" :style="{ backgroundColor: getColor(key) }"></div>
        <span class="key-label">{{ formatLabel(key) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import { computed } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import type { Task } from '@/types/Task'

const props = defineProps<{
  graphBy: string
}>()

const taskStore = useTaskStore()

const data = computed(() => {
  if (props.graphBy === 'stage') {
    return taskStore.tasksByStage
  } else if (props.graphBy === 'priority') {
    return taskStore.tasksByPriority
  }
  return {}
})

const maxCount = computed(() => {
  const counts = Object.values(data.value).map((tasks) => (tasks as Task[]).length)
  return Math.max(...counts, 1)
})

const yAxisConfig = computed(() => {
  // Step 1: Find range (min is always 0 for count data)
  const range = maxCount.value

  // Step 2: Always use exactly 6 ticks (0 through 5)
  const tickCount = 6

  // Step 3: Calculate raw interval size to fit 5 intervals (6 ticks)
  const rawInterval = range / (tickCount - 1)

  // Step 4: Round to convenient number (1, 2, 5, 10, 20, 50, etc.)
  let interval = 1
  if (rawInterval > 1) {
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawInterval)))
    const normalized = rawInterval / magnitude

    if (normalized <= 1) interval = magnitude
    else if (normalized <= 2) interval = 2 * magnitude
    else if (normalized <= 5) interval = 5 * magnitude
    else interval = 10 * magnitude
  }

  // Step 5: Calculate max value to ensure all data fits and we have 5 ticks
  const maxValue = interval * (tickCount - 1)

  return { interval, maxValue, tickCount }
})

function getHeight(value: Task[]): string {
  if (yAxisConfig.value.maxValue === 0) return '0%'
  const percentage = (value.length / yAxisConfig.value.maxValue) * 100
  return percentage + '%'
}

function getYAxisLabel(i: number): number {
  const { interval, tickCount } = yAxisConfig.value
  // Display from top to bottom
  return (tickCount - i) * interval
}

function getColor(key: string | number): string {
  if (props.graphBy === 'priority') {
    if (key === 'high') return '#ef4444' // red
    if (key === 'medium') return '#f59e0b' // orange
    if (key === 'low') return '#3b82f6' // blue
    if (key === 'undefined') return '#9ca3af' // grey
  } else if (props.graphBy === 'stage') {
    if (key === 'To Do') return '#de73ff' // purple
    if (key === 'In Progress') return '#fff12b' // sunshine yellow
    if (key === 'Completed') return '#22c55e' // green
  }
  return '#42b983' // default
}

function formatLabel(key: string | number): string {
  if (key === 'undefined') return 'Unknown'
  return String(key).charAt(0).toUpperCase() + String(key).slice(1)
}
</script>

<style scoped>
.bar-graph-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}
.graph-with-axis {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
}
.y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 12.5rem;
  padding-bottom: 0.125rem;
}
.y-label {
  font-size: 0.75rem;
  color: #6b7280;
  text-align: right;
  line-height: 1;
}
.bar-graph {
  display: flex;
  align-items: flex-end;
  justify-content: space-evenly;
  height: 12.5rem;
  width: 15rem;
  border-left: 0.125rem solid #ccc;
  border-bottom: 0.125rem solid #ccc;
  padding-right: 1rem;
  padding-left: 0.5rem;
}
.bar {
  width: 2.5rem;
  transition: background-color 0.3s ease;
}
.color-key {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem 1.5rem;
  max-width: 20rem;
  margin-bottom: 2rem;
}
.key-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.color-box {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 0.25rem;
  border: 0.0625rem solid #ccc;
}
.key-label {
  font-size: 0.875rem;
  color: #374151;
}
h2 {
  font-size: 1.5rem;
  font-weight: 600;
  color: #374151;
}
</style>
