<template>
  <div class="flex flex-row gap-2 w-full">
    <!-- Main Calendar -->
    <div class="w-3/4 p-2">
      <div
        class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-auto max-h-[600px] mx-auto"
      >
        <component
          :is="calendarComponent"
          v-if="calendarComponent"
          :options="calendarOptions"
          class="main-calendar-fc"
        />
      </div>
    </div>

    <!-- Today's Tasks Sidebar -->
    <div class="w-1/4 border-l border-gray-100 p-4">
      <TodaysTasksPanel
        :todays-tasks="todaysTasks"
        :todays-goals="todaysGoals"
        :selected-date="selectedDate"
        @taskClick="$emit('taskClick', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
/*  FullCalendar styling for main calendar */
.main-calendar-fc {
  font-size: 0.875rem;
}

/* Header styling */
.main-calendar-fc :deep(.fc-header-toolbar) {
  margin-bottom: 0.5rem !important;
  padding: 0.75rem 1rem !important;
  background: linear-gradient(135deg, #e6fff7, #c7ffe7) !important; /* light mint gradient */
  border-bottom: 1px solid #aaf5d3 !important; /* light mint border */
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
}

.main-calendar-fc :deep(.fc-toolbar-chunk) {
  display: flex !important;
  align-items: center !important;
  gap: 0.5rem !important;
}

.main-calendar-fc :deep(.fc-button-group) {
  display: flex !important;
  gap: 0.25rem !important;
}

.main-calendar-fc :deep(.fc-button) {
  padding: 0.5rem 1rem !important;
  font-size: 0.875rem !important;
  border-radius: 0.5rem !important;
  background: white !important;
  border: 1px solid #aaf5d3 !important; /* light mint border */
  color: #2e6d5b !important; /* dark mint text */
  font-weight: 500 !important;
  transition: all 0.15s ease !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05) !important;
  text-transform: capitalize !important;
}

.main-calendar-fc :deep(.fc-button:hover:not(.fc-today-button):not(.fc-button-active)) {
  background: #aaf5d3 !important; /* light mint */
  border-color: #5fd6a6 !important; /* darker mint */
  transform: scale(0.95) !important;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15) !important;
}

.main-calendar-fc :deep(.fc-button-active) {
  background: linear-gradient(135deg, #2ed8a7, #1bb98a) !important; /* darker mint gradient */
  border-color: transparent !important;
  color: white !important;
}

.main-calendar-fc :deep(.fc-button-active:hover) {
  background: linear-gradient(135deg, #1bb98a, #168f6e) !important; /* even darker mint gradient */
  transform: scale(0.95) !important;
}

.main-calendar-fc :deep(.fc-today-button) {
  background: linear-gradient(135deg, #2ed8a7, #1bb98a) !important; /* darker mint gradient */
  border-color: transparent !important;
  color: white !important;
}

.main-calendar-fc :deep(.fc-today-button:hover) {
  background: linear-gradient(135deg, #1bb98a, #168f6e) !important; /* even darker mint gradient */
  transform: scale(0.95) !important;
}

/* Title styling */
.main-calendar-fc :deep(.fc-toolbar-title) {
  font-size: 1.25rem !important;
  font-weight: 700 !important;
  color: #1f2937 !important;
  background: linear-gradient(135deg, #2ed8a7, #1bb98a) !important; /* darker mint gradient */
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  background-clip: text !important;
}

/* Calendar grid styling */
.main-calendar-fc :deep(.fc-col-header-cell) {
  background: linear-gradient(135deg, #e6fff7, #c7ffe7) !important; /* light mint gradient */
  border-color: #aaf5d3 !important; /* light mint border */
  font-weight: 600 !important;
  text-transform: uppercase !important;
  font-size: 0.75rem !important;
  letter-spacing: 0.05em !important;
  color: #2e6d5b !important; /* dark mint text */
  padding: 0.75rem 0.5rem !important;
  text-align: center !important;
}

.main-calendar-fc :deep(.fc-daygrid-day) {
  padding: 0.5rem !important;
  min-height: 68px !important;
  border-color: #c7ffe7 !important; /* light mint border */
  position: relative !important;
}

.main-calendar-fc :deep(.fc-daygrid-day-number) {
  font-size: 0.875rem !important;
  font-weight: 600 !important;
  color: #2e6d5b !important; /* dark mint text */
  padding: 0.25rem !important;
  display: block !important;
  text-align: left !important;
  line-height: 1.2 !important;
}

.main-calendar-fc :deep(.fc-daygrid-day-frame) {
  min-height: 68px !important;
  padding: 0.25rem !important;
}

.main-calendar-fc :deep(.fc-daygrid-day-events) {
  margin-top: 0.25rem !important;
  margin-bottom: 0.25rem !important;
}

.main-calendar-fc :deep(.fc-day-today) {
  background: rgba(46, 216, 167, 0.05) !important; /* mint tint */
  border-color: rgba(46, 216, 167, 0.2) !important; /* mint tint */
}

.main-calendar-fc :deep(.fc-day-today .fc-daygrid-day-number) {
  color: #1bb98a !important; /* darker mint */
  font-weight: 600 !important;
}

.main-calendar-fc :deep(.fc-day-selected) {
  background: linear-gradient(
    135deg,
    rgba(46, 216, 167, 0.05),
    rgba(27, 185, 138, 0.05)
  ) !important; /* mint gradient */
  border-color: rgba(46, 216, 167, 0.2) !important; /* mint tint */
}

.main-calendar-fc :deep(.fc-day-selected .fc-daygrid-day-number) {
  background: linear-gradient(135deg, #2ed8a7, #1bb98a) !important; /* darker mint gradient */
  color: white !important;
  border-radius: 0.375rem !important;
  padding: 0.25rem 0.5rem !important;
  font-weight: 700 !important;
  display: inline-block !important;
}

/* Event styling */
.main-calendar-fc :deep(.fc-daygrid-event) {
  border-radius: 0.375rem !important;
  border: none !important;
  padding: 0.125rem 0.375rem !important;
  font-weight: 500 !important;
  font-size: 0.75rem !important;
  text-shadow: none !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1) !important;
  transition: all 0.2s ease !important;
  margin: 1px 0 !important;
  cursor: pointer !important;
  line-height: 1.2 !important;
}

.main-calendar-fc :deep(.fc-daygrid-event:hover) {
  transform: scale(1.02) translateY(-1px) !important;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15) !important;
  z-index: 1000 !important;
}

.main-calendar-fc :deep(.fc-daygrid-event-harness) {
  margin: 1px 0 !important;
}

.main-calendar-fc :deep(.fc-event-main) {
  padding: 0 !important;
}

.main-calendar-fc :deep(.fc-event-title) {
  font-weight: 500 !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
}

.main-calendar-fc :deep(.fc-scrollgrid) {
  border: none !important;
  border-radius: 0.75rem !important;
  overflow: hidden !important;
}

.main-calendar-fc :deep(.fc-theme-standard td) {
  border-color: #c7ffe7 !important; /* light mint border */
}

.main-calendar-fc :deep(.fc-theme-standard th) {
  border-color: #aaf5d3 !important; /* light mint border */
}

/* Prevent content overflow */
.main-calendar-fc :deep(.fc-daygrid-event-harness) {
  margin: 1px 0 !important;
}

.main-calendar-fc :deep(.fc-more-link) {
  color: #1bb98a !important; /* darker mint */
  font-weight: 500 !important;
  padding: 0.125rem 0.25rem !important;
  border-radius: 0.25rem !important;
  background: rgba(46, 216, 167, 0.1) !important; /* mint tint */
  transition: all 0.15s ease !important;
}

.main-calendar-fc :deep(.fc-more-link:hover) {
  background: rgba(46, 216, 167, 0.2) !important; /* mint tint */
  transform: scale(1.05) !important;
}
</style>

<script setup lang="ts">
import TodaysTasksPanel from '@/components/TodaysTasksPanel.vue'
import type { Task } from '@/types/Task'
import type { Goal } from '@/types/Goal'

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  calendarComponent: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  calendarOptions: any
  todaysTasks: Task[]
  todaysGoals?: { starts: Goal[]; targets: Goal[] }
  selectedDate: Date
}

defineProps<Props>()

defineEmits<{
  taskClick: [task: Task]
}>()
</script>
