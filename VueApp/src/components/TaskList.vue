<template>
  <div class="task-list-wrapper">
    <div class="sort-filter">
      <label for="stage-filter">Filter by Stage:</label>
      <select v-model="sortStage.selectedStage" name="stage-filter">
        <option :value="undefined">All Stages</option>
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
      <label for="priority-filter">Filter by Priority:</label>
      <select v-model="sortPriority.selectedPriority" name="priority-filter">
        <option value="all">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
        <option :value="undefined">Unknown</option>
      </select>
      <label for="date-sort">Sort by Due Date:</label>
      <select v-model="sortDate.direction" name="date-sort">
        <option value="asc">Earliest->Latest</option>
        <option value="desc">Latest->Earliest</option>
      </select>
    </div>
    <div class="task-list">
      <TaskCard
        v-for="task in wantedTasks"
        :key="task.id"
        :task="task"
        @delete="taskStore.deleteTask(task.id)"
        @mark-completed="taskStore.updateTaskStage(task.id, 'Completed')"
        @unmark-completed="taskStore.updateTaskStage(task.id, 'To Do')"
        @edit="editTask"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import TaskCard from '@/components/TaskCard.vue'
import { useTaskStore } from '@/stores/taskStore'
import { computed, ref, watch } from 'vue'
import type { Stage, Priority } from '@/types/Task'
const taskStore = useTaskStore()
const stageFilter = ref<Stage | undefined>(undefined)
const sortStage = ref({
  selectedStage: undefined as Stage | undefined,
})
const priorityFilter = ref<Priority | undefined | 'all'>('all')
const sortPriority = ref({
  selectedPriority: 'all' as Priority | undefined | 'all',
})
const sortDate = ref({
  direction: undefined as 'asc' | 'desc' | undefined,
})
const wantedTasks = computed(() => {
  let filtered = taskStore.tasks

  if (stageFilter.value !== undefined) {
    filtered = filtered.filter((task) => task.currentStage === stageFilter.value)
  }

  if (priorityFilter.value !== 'all') {
    filtered = filtered.filter((task) => task.priority === priorityFilter.value)
  }
  if (sortDate.value.direction === 'asc') {
    filtered = filtered.slice().sort((a, b) => {
      if (a.dueDate && b.dueDate) {
        return a.dueDate.getTime() - b.dueDate.getTime()
      } else if (a.dueDate) {
        return -1
      } else if (b.dueDate) {
        return 1
      } else {
        return 0
      }
    })
  } else if (sortDate.value.direction === 'desc') {
    filtered = filtered.slice().sort((a, b) => {
      if (a.dueDate && b.dueDate) {
        return b.dueDate.getTime() - a.dueDate.getTime()
      } else if (a.dueDate) {
        return 1
      } else if (b.dueDate) {
        return -1
      } else {
        return 0
      }
    })
  }
  return filtered
})

watch(
  () => [
    sortStage.value.selectedStage,
    sortPriority.value.selectedPriority,
    sortDate.value.direction,
  ],
  ([newSelection1, newSelection2, newSelection3]) => {
    stageFilter.value = newSelection1 as Stage | undefined
    priorityFilter.value = newSelection2 as 'high' | 'medium' | 'low' | undefined
    sortDate.value.direction = newSelection3 as 'asc' | 'desc' | undefined
  },
)
const emit = defineEmits<{
  (e: 'edit', title: string): void
}>()
function editTask(taskTitle: string) {
  emit('edit', taskTitle)
}
</script>

<style scoped>
.task-list-wrapper {
  margin-bottom: 3.5rem;
}
.sort-filter {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 1rem;
}
label {
  margin-left: 2rem;
  margin-right: 0.5rem;
  font-size: 1.125rem;
}
select {
  padding: 0.5rem;
  font-size: 1rem;
  border-radius: 5rem;
}
</style>
