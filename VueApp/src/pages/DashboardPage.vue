<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import CalendarDatePicker from '@/components/CalendarDatePicker.vue'
import { useCalendarLogic } from '@/types/useCalendarLogic'
import CalendarView from '@/components/CalendarView.vue'

// Initialize calendar logic
const {
  calendarComponent,
  calendarOptions,
  calendarApi,
  selectedDate,
  todaysTasks,
  todaysGoals,
  handleDateChange,
  initializeCalendar,
  cleanup,
} = useCalendarLogic()

// Add missing event handler
function handleTaskClick(task: unknown) {
  // Implement your task click logic here
  console.log('Task clicked:', task)
}

// Initialize calendar on mount
onMounted(async () => {
  await initializeCalendar()
})

// Cleanup on unmount
onUnmounted(() => {
  cleanup()
})
</script>

<template>
  <div class="dashboard-page p-6">
    <section class="flex-1 overflow-auto pt-4 pb-8">
      <div class="dashboard-header-row">
        <h1>My Calendar</h1>
        <div class="date-picker-wrapper">
          <CalendarDatePicker
            :calendar-api="calendarApi"
            :selected-date="selectedDate"
            @date-change="handleDateChange"
          />
        </div>
      </div>
      <!-- Main Calendar Card - Full Width Page but Normal Calendar Size -->
      <div class="px-6">
        <CalendarView
          :calendar-component="calendarComponent"
          :calendar-options="calendarOptions"
          :todays-tasks="todaysTasks"
          :todays-goals="todaysGoals"
          :selected-date="selectedDate"
          @taskClick="handleTaskClick"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.dashboard-page {
  width: 100%;
}
.dashboard-header-row {
  width: 73%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}
.date-picker-wrapper {
  min-width: 220px;
  display: flex;
  justify-content: flex-end;
}
h1 {
  color: rgb(63, 181, 148);
  font-size: 3rem;
  font-family: cursive, sans-serif;
  font-weight: 500;
  margin-bottom: 0;
  margin-top: -2rem;
}
</style>
