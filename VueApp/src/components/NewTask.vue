<template>
  <div class="Add-Task-Form">
    <h2 v-if="edit != null">Edit Task</h2>
    <h2 v-else>Add New Task</h2>
    <form>
      <label for="task-title">Task Title:</label>
      <input type="text" id="task-title" name="task-title" required v-model="form.title" />
      <br />

      <label for="task-description">Description:</label>
      <br />
      <textarea id="task-description" name="task-description" v-model="form.description"></textarea>
      <br />

      <label for="due-date">Due Date:</label>
      <input type="date" id="due-date" name="due-date" v-model="form.dueDate" />
      <br />
      <label for="priority">Priority:</label>
      <select id="priority" name="priority" v-model="form.priority">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <br />
      <label for="current-stage">Current Stage:</label>
      <select id="current-stage" name="current-stage" v-model="form.currentStage">
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
      <br />
      <button
        v-if="editObject != null"
        type="submit"
        @click.prevent="edited(editObject.id)"
        :disabled="!allFilled"
      >
        Save Changes
      </button>
      <button v-else type="submit" @click.prevent="submited" :disabled="!allFilled">
        Add Task
      </button>
    </form>
  </div>
</template>
<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { Task } from '@/types/Task'
import type { Stage, Priority } from '@/types/Task'
import { useTaskStore } from '@/stores/taskStore'

const taskStore = useTaskStore()
const tasks = computed(() => taskStore.tasks)

const props = defineProps<{
  edit?: string | null
}>()

const emit = defineEmits(['Submit', 'edit'])

const editObject = computed(() =>
  props.edit ? tasks.value.find((task) => task.title === props.edit) : undefined,
)

const form = ref({
  title: '',
  description: '',
  dueDate: '',
  priority: undefined as Priority | undefined,
  currentStage: 'To Do' as Stage,
})

// Watch editObject and update form when it changes
watch(
  editObject,
  (newEditObject) => {
    if (newEditObject) {
      form.value.title = newEditObject.title
      form.value.description = newEditObject.description || ''
      const dateString = newEditObject.dueDate
        ? newEditObject.dueDate.toISOString().split('T')[0]
        : ''
      form.value.dueDate = dateString || ''
      form.value.priority = newEditObject.priority
      form.value.currentStage = newEditObject.currentStage
    }
  },
  { immediate: true },
)

function edited(id: number) {
  // Parse date string to avoid timezone issues
  let dueDate: Date | undefined = undefined

  if (form.value.dueDate) {
    const parts = form.value.dueDate.split('-')
    const year = parseInt(parts[0]!)
    const month = parseInt(parts[1]!)
    const day = parseInt(parts[2]!)
    dueDate = new Date(year, month - 1, day) // month is 0-indexed
  }

  const Edited = new Task({
    title: form.value.title,
    description: form.value.description,
    dueDate: dueDate,
    priority: form.value.priority as Priority | undefined,
    currentStage: form.value.currentStage as Stage,
  })
  taskStore.updateTask(Edited, id)
  emit('Submit')
}
function submited() {
  // Parse date string to avoid timezone issues
  let dueDate: Date | undefined = undefined

  if (form.value.dueDate) {
    const parts = form.value.dueDate.split('-')
    const year = parseInt(parts[0]!)
    const month = parseInt(parts[1]!)
    const day = parseInt(parts[2]!)
    dueDate = new Date(year, month - 1, day) // month is 0-indexed
  }

  const New = new Task({
    title: form.value.title,
    description: form.value.description,
    dueDate: dueDate,
    priority: form.value.priority as Priority | undefined,
    currentStage: form.value.currentStage as Stage,
  })
  taskStore.addTask(New)
  emit('Submit')
}

const allFilled = ref(false)

watch(
  [form],
  ([newForm]) => {
    // Only check required fields: title and milestoneCount must be defined
    const titleFilled = newForm.title !== ''
    const statusFilled = newForm.currentStage !== undefined
    allFilled.value = titleFilled && statusFilled
  },
  { deep: true },
)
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
  width: 80%;
  padding: 0.5rem;
  margin: 0.5rem 0;
  border: 1px solid #ccc;
  border-radius: 0.25rem;
  box-sizing: border-box;
}
.Add-Task-Form {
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
select {
  margin-left: 1rem;
  margin-bottom: 0.75rem;
  border-radius: 0.25rem;
  text-align: center;
  padding: 0.25rem;
}
</style>
