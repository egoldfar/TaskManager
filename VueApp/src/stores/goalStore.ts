import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { Goal } from '@/types/Goal'

export const useGoalStore = defineStore('goals', () => {
  // State
  const goals = ref<Goal[]>([
    new Goal({
      title: 'Learn Vue 3 + TypeScript',
      description: 'Understand the basics of Vue 3 and TypeScript',
      startDate: '2025-10-01',
      targetDate: '2025-12-31',
      milestones: [
        { title: 'Complete Vue 3 Tutorial', done: true },
        { title: 'Build a Vue 3 App', done: true },
      ],
    }),
    new Goal({
      title: 'Build a Portfolio Website',
      description: 'Create a personal portfolio to showcase projects',
      startDate: '2025-11-01',
      targetDate: '2026-01-15',
      milestones: [
        { title: 'Design Website Layout', done: true },
        { title: 'Develop Website', done: false },
        { title: 'Deploy Website', done: false },
      ],
    }),
  ])

  // Getters
  const completedGoals = computed(() => goals.value.filter((goal) => goal.completed))

  const pendingGoals = computed(() => goals.value.filter((goal) => !goal.completed))

  // Actions
  function addGoal(goal: Goal) {
    goals.value.push(goal)
  }

  function deleteGoal(goalTitle: string) {
    const index = goals.value.findIndex((goal) => goal.title === goalTitle)
    if (index !== -1) {
      goals.value.splice(index, 1)
    }
  }

  function updateGoal(goalTitle: string, updates: Partial<Goal>) {
    const goal = goals.value.find((goal) => goal.title === goalTitle)
    if (updates.milestones?.length === 0) {
      deleteGoal(goalTitle)
    }
    if (goal) {
      Object.assign(goal, updates)
    }
  }

  function toggleMilestone(goalTitle: string, milestoneIndex: number) {
    const goalIndex = goals.value.findIndex((goal) => goal.title === goalTitle)
    const goal = goals.value[goalIndex]
    if (goal && goal.milestones && goal.milestones[milestoneIndex]) {
      const milestone = goal.milestones[milestoneIndex]

      // If marking as complete, check all previous milestones are done
      if (!milestone.done) {
        const allPreviousComplete = goal.milestones.slice(0, milestoneIndex).every((m) => m.done)

        if (!allPreviousComplete) {
          window.alert(
            `Cannot mark milestone: '${milestone.title}' as complete, previous milestones are not completed`,
          )
          return
        }

        // Mark as complete
        milestone.done = true
      } else {
        // If marking as incomplete, mark all future milestones as incomplete too
        milestone.done = false

        for (let i = milestoneIndex + 1; i < goal.milestones.length; i++) {
          const futureMilestone = goal.milestones[i]
          if (!futureMilestone) break

          if (!futureMilestone.done) break // Stop when we hit an already incomplete milestone

          futureMilestone.done = false
        }
      }

      // Update the completed status based on all milestones
      goal.updateCompletedStatus()

      // Trigger reactivity by replacing the goal in the array
      goals.value.splice(goalIndex, 1, goal)
    }
  }

  function deleteMilestone(goalId: number, milestoneIndex: number) {
    const goal = goals.value.find((g) => g.id === goalId)
    if (goal) {
      goal.milestones.splice(milestoneIndex, 1)
      if (goal.milestones.length === 0) {
       deleteGoal(goal.title);
      }
      goal.updateCompletedStatus()
    }
  }

  function addMilestone(goalId: number, milestoneTitle: string) {
    const goal = goals.value.find((g) => g.id === goalId)
    if (goal) {
      goal.milestones.push({ title: milestoneTitle, done: false })
      goal.updateCompletedStatus()
    }
  }

  return {
    // State
    goals,
    // Getters
    completedGoals,
    pendingGoals,
    // Actions
    addGoal,
    deleteGoal,
    updateGoal,
    toggleMilestone,
    deleteMilestone,
    addMilestone,
  }
})
