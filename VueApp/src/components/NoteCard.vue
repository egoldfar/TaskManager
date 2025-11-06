<template>
  <div class="note-card" :style="{ backgroundColor: note.Color }" 
  @click="((showDetails = true), (selectedItem = note))">
    <h3 class="note-title">{{ note.Title }}</h3>
    <div class="note-content">{{ note.Content }}</div>
    <EditButtons @edit="editNote(note.Title)" @delete="deleteNote(note.Title)" @click.stop/>
  </div>
      <ShowDetails
      v-if="showDetails"
      :display="selectedItem"
      @OverlayClosed="((showDetails = false), (selectedItem = null))"
      @click.stop
    />
</template>
<script setup lang="ts">
import type { Note } from '@/types/Note'
import EditButtons from './EditButtons.vue';
import { ref } from 'vue'
import ShowDetails from './ShowDetails.vue'
const showDetails = ref<boolean>(false)
const selectedItem = ref<Note | null>(null)

defineProps<{
  note: Note
}>()

const emit = defineEmits<{
  (e: 'editNote', title: string): void
  (e: 'deleteNote', title: string): void
}>()

function editNote(title: string) {
  emit('editNote', title)
}

function deleteNote(title: string) {
  emit('deleteNote', title)
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Pacifico&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Indie+Flower&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');
.note-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.note-title {
  font-size: 1.5rem;
  font-family: 'Dancing Script', 'Pacifico', 'Indie Flower', cursive, sans-serif;
  text-align: center;
  margin-bottom: 8px;
  color: #0c0260;
}
.note-content {
  font-size: 1.25rem;
  font-family: 'Caveat', cursive, sans-serif;
  color: #022a65;
}

</style>
