<template>
  <div id="goal-stats">
    <h2>Goal Statistics</h2>
    <div class="circular-progress">
      <svg width="180" height="180" viewBox="0 0 120 120">
        <!-- Background circle (grey) -->
        <circle cx="60" cy="60" r="50" fill="none" stroke="#e0e0e0" stroke-width="10" />
        <!-- Progress circle (gradient gold) -->
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          :stroke="progressPercentage === 100 ? '#FFD700' : 'url(#goldGradient)'"
          stroke-width="7"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="progressOffset"
          transform="rotate(-90 60 60)"
        />
        <!-- Gradient definition -->
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: #ffd700; stop-opacity: 1" />
            <stop offset="100%" style="stop-color: #ffa500; stop-opacity: 1" />
          </linearGradient>
        </defs>
      </svg>
      <div class="progress-text">{{ progressPercentage }}%</div>
    </div>
    <div class="stats-container">
      <div class="goal-cat">
        Completed Goals: <br />
        <span class="goal-count">{{ completedGoals }}</span>
      </div>
      <div class="goal-cat">
        Pending Goals: <br />
        <span class="goal-count">{{ pendingGoals }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { Goal } from '@/types/Goal'

const props = defineProps<{
  goals: Goal[]
}>()

const completedGoals = computed(() => props.goals.filter((goal) => goal.completed).length)
const pendingGoals = computed(() => props.goals.filter((goal) => !goal.completed).length)

// Calculate progress percentage
const progressPercentage = computed(() => {
  const total = props.goals.length
  if (total === 0) return 100 // 0 goals = 100% completed
  return Math.round((completedGoals.value / total) * 100)
})

// Circle properties for SVG
const circumference = 2 * Math.PI * 50 // radius = 50
const progressOffset = computed(() => {
  return circumference - (progressPercentage.value / 100) * circumference
})
</script>

<style scoped>
#goal-stats {
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  max-width: 80%;
  margin: auto;
  text-align: center;
}
.goal-cat {
  font-size: 1.5rem;
  color: #555;
  font-weight: 300;
  padding: 0.25rem;
  border-color: #3fb594;
  border-width: 0.25rem;
  border-radius: 5%;
  text-align: center;
}

.goal-count {
  font-size: 3rem;
  color: #3fb594;
  font-weight: 600;
}

.stats-container {
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
  align-items: center;
}

.circular-progress {
  position: relative;
  width: 180px;
  height: 180px;
  margin: 0 auto;
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
}
h2 {
  font-size: 2rem;
  font-weight: 200;
  margin-bottom: 1rem;
}
</style>
