<template>
  <div class="Add-Goal-Form">
    <h2 v-if="edit">Edit Goal</h2>
    <h2 v-else>Add New Goal</h2>
    <form>
      <label for="goal-title">Goal Title:</label>
      <input type="text" id="goal-title" name="goal-title" required v-model="form.title" />
      <br />

      <label for="goal-description">Description:</label>
      <br />
      <textarea id="goal-description" name="goal-description" v-model="form.description"></textarea>
      <br />

      <label for="start-date">Start Date:</label>
      <input type="date" id="start-date" name="start-date" v-model="form.startDate" />
      <br />
      <label for="target-date">Target Date:</label>
      <input type="date" id="target-date" name="target-date" v-model="form.targetDate" />
      <br />

      <label for="milestones">Amount of Milestones:</label>
      <div>
        <label v-for="n in 6" :key="n">
          <input
            type="radio"
            name="milestones"
            :value="n - 1"
            v-model="milestoneCount"
            required
          />{{ n - 1 }}
        </label>
      </div>

      <div v-for="i in milestoneCount" :key="i">
        <label :for="`milestone-${i}`">Milestone {{ i }}:</label><br />
        <div style="display: inline-flex; align-items: center; gap: 0.5rem">
          <input type="text" :id="`milestone-${i - 1}`" v-model="milestones[i - 1]" required />
          <button
            v-if="editObject"
            @click="deleteMilestone(editObject.id, i - 1)"
            type="button"
            style="background: none; width: 2%"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="grey"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 6h18"></path>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </div>
      </div>
      <button v-if="edit" type="submit" @click.prevent="edited" :disabled="!allFilled">
        Save Changes
      </button>
      <button v-else type="submit" @click.prevent="submited" :disabled="!allFilled">
        Add Goal
      </button>
    </form>
  </div>
</template>
<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { Goal } from '@/types/Goal'
import { useGoalStore } from '@/stores/goalStore'

const goalStore = useGoalStore()
const goals = computed(() => goalStore.goals)

const emit = defineEmits(['Submit'])
const props = defineProps<{
  edit?: string | null
}>()

const editObject = computed(() =>
  props.edit ? goals.value.find((goal) => goal.title === props.edit) : undefined,
)

const form = ref({
  title: '',
  description: '',
  startDate: '',
  targetDate: '',
})
const milestoneCount = ref<number | undefined>(undefined) // No radio selected by default
const milestones = ref<string[]>([])
const milestoneDoneStatus = ref<boolean[]>([])

// Watch editObject and update form when it changes
watch(
  editObject,
  (newEditObject) => {
    if (newEditObject) {
      form.value.title = newEditObject.title
      form.value.description = newEditObject.description || ''
      form.value.startDate = newEditObject.startDate || ''
      form.value.targetDate = newEditObject.targetDate || ''
      milestoneCount.value = newEditObject.milestones.length
      milestones.value = newEditObject.milestones.map((m) => m.title)
      milestoneDoneStatus.value = newEditObject.milestones.map((m) => m.done)
    }
  },
  { immediate: true, deep: true },
)

// Watch milestoneCount and adjust milestones array length
watch(milestoneCount, (newCount) => {
  if (newCount !== undefined) {
    if (editObject.value) {
      // If editing and decreasing count, trim both arrays
      if (newCount < milestones.value.length) {
        milestones.value = milestones.value.slice(0, newCount)
        milestoneDoneStatus.value = milestoneDoneStatus.value.slice(0, newCount)
      } else if (newCount > milestones.value.length) {
        // If increasing count, add empty strings and false status
        const toAdd = newCount - milestones.value.length
        milestones.value.push(...Array(toAdd).fill(''))
        milestoneDoneStatus.value.push(...Array(toAdd).fill(false))
      }
    } else {
      // If creating new, fill with empty strings and false status
      milestones.value = Array(newCount).fill('')
      milestoneDoneStatus.value = Array(newCount).fill(false)
    }
  }
})

function submited() {
  const New = new Goal({
    title: form.value.title,
    description: form.value.description,
    startDate: form.value.startDate,
    targetDate: form.value.targetDate,
    milestones: milestones.value.map((title) => ({ title, done: false })),
  })
  goalStore.addGoal(New)
  emit('Submit')
}

const allFilled = ref(false)

watch(
  [form, milestones, milestoneCount],
  ([newForm, newMilestones, newCount]) => {
    // Only check required fields: title and milestoneCount must be defined
    const titleFilled = newForm.title !== ''
    const milestoneCountSelected = typeof newCount === 'number'

    // Only check milestone inputs if milestoneCount > 0
    let milestonesFilled = true
    if (typeof newCount === 'number' && newCount > 0) {
      milestonesFilled =
        newMilestones.length >= newCount &&
        newMilestones.slice(0, newCount).every((input) => input.trim() !== '')
    }

    allFilled.value = titleFilled && milestoneCountSelected && milestonesFilled
  },
  { deep: true },
)

function edited() {
  if (!editObject.value) return

  const Updated = new Goal({
    title: form.value.title,
    description: form.value.description,
    startDate: form.value.startDate,
    targetDate: form.value.targetDate,
    milestones: milestones.value.map((title, index) => ({
      title,
      done: milestoneDoneStatus.value[index] || false,
    })),
  })
  goalStore.updateGoal(editObject.value.title, Updated)
  emit('Submit')
}

function deleteMilestone(goalId: number, milestoneIndex: number) {
  goalStore.deleteMilestone(goalId, milestoneIndex)
  // Check if the goal still exists (it gets deleted if all milestones are removed)
  const goalStillExists = goalStore.goals.find((g) => g.id === goalId)
  if (!goalStillExists) {
    emit('Submit') // Close the form
  }
}
</script>
<style scoped>
label {
  margin-left: 1rem;
}
input {
  margin-right: 1rem;
  margin-left: 1rem;
}
h2 {
  color: rgb(63, 181, 148);
  font-size: larger;
  margin-bottom: 1rem;
  text-decoration: dashed underline;
}
input[type='text'],
textarea,
input[type='date'] {
  width: 100%;
  padding: 0.5rem;
  margin: 0.5rem 0;
  border: 1px solid #ccc;
  border-radius: 0.25rem;
  box-sizing: border-box;
}
input[type='radio'] {
  margin-left: 0.125rem;
  margin-right: 0.25rem;
}
.Add-Goal-Form {
  background-color: #f9fffd;
  border: 1px solid #d5f5ec;
  padding: 1rem;
  width: 100%;
  max-height: 30rem;
  overflow: scroll;
}
button {
  background-color: rgb(63, 181, 148);
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  cursor: pointer;
}
button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
