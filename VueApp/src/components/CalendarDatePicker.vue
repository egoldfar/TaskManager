<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<template>
  <div
    class="flex items-center gap-3 bg-white rounded-lg border border-gray-200 p-3 shadow-sm mb-4 calendar-date-picker-row"
  >
    <span class="text-sm font-medium text-gray-700">Go to:</span>

    <!-- Year Selector -->
    <select
      v-model="selectedYear"
      @change="navigateToDate"
      class="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option v-for="year in yearOptions" :key="year" :value="year">
        {{ year }}
      </option>
    </select>

    <!-- Month Selector -->
    <select
      v-model="selectedMonth"
      @change="navigateToDate"
      class="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option v-for="(month, index) in monthOptions" :key="index" :value="index">
        {{ month }}
      </option>
    </select>

    <!-- Day Selector -->
    <select
      v-model="selectedDay"
      @change="navigateToDate"
      class="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option v-for="day in dayOptions" :key="day" :value="day">
        {{ day }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  calendarApi?: any
  selectedDate?: Date
}

const props = defineProps<Props>()
const emit = defineEmits<{
  dateChange: [date: Date]
}>()

const selectedYear = ref(new Date().getFullYear())
const selectedMonth = ref(new Date().getMonth())
const selectedDay = ref(new Date().getDate())

// Watch for external selectedDate changes (from calendar navigation)
watch(
  () => props.selectedDate,
  (newDate) => {
    if (newDate) {
      const year = newDate.getFullYear()
      const month = newDate.getMonth()
      const day = newDate.getDate()

      // Only update if the values are actually different
      if (
        selectedYear.value !== year ||
        selectedMonth.value !== month ||
        selectedDay.value !== day
      ) {
        selectedYear.value = year
        selectedMonth.value = month
        selectedDay.value = day
      }
    }
  },
  { immediate: true },
)

// Generate year options (current year ± 5 years)
const yearOptions = computed(() => {
  const currentYear = new Date().getFullYear()
  const years: number[] = []
  for (let i = currentYear - 5; i <= currentYear + 5; i++) {
    years.push(i)
  }
  return years
})

// Month names
const monthOptions = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

// Compute number of days in the selected month/year
const dayOptions = computed(() => {
  const days: number[] = []
  for (let i = 1; i <= new Date(selectedYear.value, selectedMonth.value + 1, 0).getDate(); i++) {
    days.push(i)
  }
  return days
})

function navigateToDate() {
  const targetDate = new Date(selectedYear.value, selectedMonth.value, selectedDay.value)
  // Just emit the date change event, parent will handle calendar navigation
  emit('dateChange', targetDate)
}

// Initialize with current calendar date when component mounts
onMounted(() => {
  if (props.calendarApi) {
    const currentDate = props.calendarApi.getDate()
    selectedYear.value = currentDate.getFullYear()
    selectedMonth.value = currentDate.getMonth()
    selectedDay.value = currentDate.getDate()
  }
})
/* Add extra gap below the selector row */
</script>
