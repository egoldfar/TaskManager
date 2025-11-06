<!-- GoalsPage.vue -->
<template>
  <div id="goals-page">
    <h1>My Goals</h1>
    <!-- Content goes here -->
    <ImageButton :imageSrc="goalsIconUrl" altText=" " buttonText="Add Goal" @click="addNewGoal" />
    <ShowDetails
      v-if="showDetails"
      :display="selectedItem"
      @OverlayClosed="((showDetails = false), (selectedItem = null))"
      @click.stop
    />
    <div class="goals-and-stats">
      <div class="goal-list">
        <div class="goal-card" v-for="(goal, goalIndex) in goals" :key="goal.title" 
        @click="((showDetails = true), (selectedItem = goal))">
          <div class="goal-content-row">
            <div class="goal-info">
              <h3>{{ goal.title }}</h3>
              <p>{{ goal.description }}</p>
            <EditButtons style="float: left"
            @edit="edit(goal.title)" @delete="goalStore.deleteGoal(goal.title)" 
            @click.stop
            />
            </div>
            <ProgressBar
              :progress="goal.progress"
              :milestones="goal.milestones"
              @milestoneClicked="handleMilestoneClick(goal, goalIndex, $event)"
              @click.stop
            />
            <img v-if="goal.completed" src="@/assets/GoldTrophy.png" alt="Completed" />
            <img v-else src="@/assets/SilverTrophy.png" alt="Not Done Yet" />
          </div>
        </div>
      </div>
      <div class="goal-stats-wrapper">
        <GoalStats :goals="goals" />
      </div>
    </div>
    <AddNew
      v-if="showAddNew"
      type="goal"
      :edit="editGoal"
      @FormSubmitted="overlayClosed"
      @OverlayClosed="overlayClosed"
    />
  </div>
</template>

<script lang="ts" setup>
// Add your script logic here
import { ref, computed } from 'vue'
import ImageButton from '@/components/ImageButton.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import { Goal } from '@/types/Goal'
import AddNew from '@/components/AddNew.vue'
import GoalStats from '@/components/GoalStats.vue'
import { useGoalStore } from '@/stores/goalStore'
import EditButtons from '@/components/EditButtons.vue'
import ShowDetails from '@/components/ShowDetails.vue'

const selectedItem = ref<Goal | null>(null)
const showDetails = ref(false)
const showAddNew = ref(false)
const goalsIconUrl = new URL('@/assets/GoalsIcon.png', import.meta.url).href
const goalStore = useGoalStore()
const goals = computed(() => goalStore.goals)
const editGoal = ref<string | null>(null)

function addNewGoal() {
  showAddNew.value = true
}

function overlayClosed() {
  showAddNew.value = false
  editGoal.value = null
}

function handleMilestoneClick(goal: Goal, goalIndex: number, milestoneIndex: number) {
  goalStore.toggleMilestone(goal.title, milestoneIndex)
}
function edit(goalTitle: string) {
  editGoal.value = goalTitle
  showAddNew.value = true
}
</script>

<style scoped>
#goals-page {
  padding: 2rem;
  padding-bottom: 8rem;
}
.goal-card {
  background-color: #f9fffd;
  border: 1px solid #d5f5ec;
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  margin-left: 2.5rem;
  width: 100%;
}
.goal-content-row {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.goal-info {
  flex: 50%;
}
p {
  color: #034d40;
  font-size: 0.75rem;
  margin-bottom: 0.5rem;
}
img {
  width: 3rem;
}
h1 {
  color: rgb(63, 181, 148);
  font-size: 3rem;
  font-family: cursive, sans-serif;
  font-weight: 500;
  margin-bottom: 1.5rem;
  margin-top: -1.5rem;
}

.goals-and-stats {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.goal-list {
  flex: 1;
}

.goal-stats-wrapper {
  position: sticky;
  top: 2rem;
  align-self: flex-start;
}
</style>
