<template>
  <div class="progress-bar-row">
    <div class="progress-bar-container">
      <div
        class="progress-bar-fill"
        :style="{ width: progress + '%' }"
        role="progressbar"
        :aria-valuenow="progress"
        aria-valuemin="0"
        aria-valuemax="100"
      ></div>
      <!-- Milestone markers -->
      <div
        v-for="(milestone, index) in milestones"
        :key="index"
        class="milestone-marker"
        :style="{ left: calculateMilestonePosition(index) + '%' }"
        :class="{ 'milestone-done': milestone.done, 'milestone-pending': !milestone.done }"
        @click="milestoneClicked(index)"
      >
        <svg width="16" height="20" viewBox="0 0 24 32" fill="currentColor">
          <path
            d="M12 0C7.6 0 4 3.6 4 8c0 5.4 8 13 8 13s8-7.6 8-13c0-4.4-3.6-8-8-8zm0 11c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"
          />
        </svg>
        <span class="milestone-title">{{ milestone.title }}</span>
      </div>
      <p
        style="color: #034d40; font-size: 0.65rem; text-align: center; margin-top: 0.2rem"
      >
        Click on a milestone to change its status.
      </p>
    </div>
    <span class="progress-text">{{ progress }}%</span>
  </div>
</template>

<script lang="ts" setup>
import type { Milestone } from '@/types/Goal'
interface Props {
  progress: number // Expected range: 0–100
  milestones: Milestone[]
}

const props = defineProps<Props>()

// Calculate position for each milestone (evenly spaced)
function calculateMilestonePosition(index: number) {
  const totalMilestones = props.milestones.length
  if (totalMilestones === 0) return 0
  return ((index + 1) / totalMilestones) * 100
}

function milestoneClicked(index: number) {
  emit('milestoneClicked', index)
}

const emit = defineEmits(['milestoneClicked'])
</script>

<style scoped>
.progress-bar-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
}
.progress-bar-container {
  position: relative;
  width: 14rem;
  height: 0.8rem;
  background-color: #e6f7f3; /* light aqua background */
  border-radius: 12px;
  overflow: visible;
  flex-shrink: 0;
}
.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #7fffd4, rgb(63, 181, 148)); /* your color scheme */
  transition: width 0.3s ease;
  border-radius: 12px;
}
.progress-text {
  font-size: 0.9rem;
  color: rgb(63, 181, 148);
  font-weight: 600;
}
.milestone-marker {
  position: absolute;
  top: -0.75rem;
  transform: translateX(-60%);
  transition: color 0.3s ease;
  z-index: 10;
  cursor: pointer;
}
.milestone-done {
  color: #22c55e; /* green */
}
.milestone-pending {
  color: #ef4444; /* red */
}

.milestone-title {
  visibility: hidden;
  font-size: 0.75rem;
  width: 5rem;
  color: black;
  text-align: center;
  padding: 6px;
  border-radius: 6px;

  /* Position the tooltip */
  position: absolute;
  z-index: 1;
  bottom: 130%; /* place above the element */
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity 0.3s;
}

/* Arrow at the bottom */
.milestone-title::after {
  content: '';
  position: absolute;
  top: 100%; /* arrow below the tooltip */
  left: 50%;
  margin-left: -5px;
  border-width: 5px;
  border-style: solid;
  border-color: #333 transparent transparent transparent;
}

/* Show the tooltip on hover */
.milestone-marker:hover .milestone-title {
  visibility: visible;
  opacity: 1;
}
</style>
