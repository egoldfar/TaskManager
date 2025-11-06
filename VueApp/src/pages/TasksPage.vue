<!-- TasksPage.vue -->
<template>
  <div class="tasks-page">
    <div class="title-list" style="width: 75%;">
      <h1>My Tasks</h1>
      <TaskList @edit="editTask"/>
    </div>
    <div class="key-charts">
        <div class="key-container">
        <h3 class="key-title">Priority Key:</h3>
        <TaskPriorityKey :goals="false" />
      </div>
      <div class="bar-graph-container">
        <TaskBarGraph :graphBy="'stage'" />
        <TaskBarGraph :graphBy="'priority'" />
      </div>
    </div>
    <ImageButton :imageSrc="addTaskIcon" altText=" " buttonText="New Task" @click="addNewTask" />
    <AddNew
      v-if="showAddNew"
      type="task"
      :edit="edit"
      @FormSubmitted="overlayClosed"
      @OverlayClosed="overlayClosed"
    />
  </div>
</template>

<script lang="ts" setup>
import ImageButton from '@/components/ImageButton.vue'
import TaskList from '@/components/TaskList.vue'
import TaskPriorityKey from '@/components/TaskPriorityKey.vue'
import { ref } from 'vue'
import AddNew from '@/components/AddNew.vue'
import TaskBarGraph from '@/components/TaskBarGraph.vue'
const addTaskIcon = new URL('@/assets/TaskIcon.png', import.meta.url).href
const showAddNew = ref(false)
const edit = ref<string | null>(null)

function addNewTask() {
  showAddNew.value = true
}
function overlayClosed() {
  showAddNew.value = false
  edit.value = null
}
function editTask(taskTitle: string) {
  edit.value = taskTitle
  showAddNew.value = true
}
</script>

<style scoped>
.tasks-page {
  padding: 2rem;
  padding-bottom: 8rem;
  display: flex;
  flex-direction: row;
  gap: 3rem;
}

.key-container {
  border: 2px solid #10b981;
  border-radius: 8px;
  padding: 1rem;
  width: 15rem;
  margin-bottom: 2rem;
  margin-left: auto;
}
.key-title {
  color: #10b981;
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 0.75rem 0;
}
h1 {
  color: rgb(63, 181, 148);
  font-size: 3rem;
  font-family: cursive, sans-serif;
  font-weight: 500;
  margin-bottom: 1.5rem;
  margin-top: -1.5rem;
}

</style>
