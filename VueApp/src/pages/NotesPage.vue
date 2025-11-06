<!-- NotesPage.vue -->
<template>
  <div class="notes-page">
    <div class="note-cards">
      <NoteCard
        v-for="(note, index) in notes"
        :key="index"
        :note="note"
        @deleteNote="handleDelete"
        @editNote="handleEdit"
      />
    </div>
    <ImageButton :imageSrc="notesIconUrl" altText=" " buttonText="New Note" @click="addNewNote" />
    <AddNew
      v-if="showAddNew"
      type="note"
      :edit="edit"
      @FormSubmitted="overlayClosed"
      @OverlayClosed="overlayClosed"
    />
  </div>
</template>

<script lang="ts" setup>
import ImageButton from '@/components/ImageButton.vue'
import NoteCard from '@/components/NoteCard.vue'
import AddNew from '@/components/AddNew.vue'
import { ref, computed } from 'vue'
import { useNoteStore } from '@/stores/noteStore'
const notesIconUrl = new URL('@/assets/NotesIcon.png', import.meta.url).href
const showAddNew = ref(false)
const edit = ref<string | null>(null)
const noteStore = useNoteStore()
const notes = computed(() => noteStore.getNotes)


function addNewNote() {
  showAddNew.value = true
}

function overlayClosed() {
  showAddNew.value = false
  edit.value = null
}
function handleDelete(title: string) {
  noteStore.removeNote(title)
}
function handleEdit(title: string) {
  edit.value = title
  showAddNew.value = true
}

</script>

<style scoped>
.notes-page {
  padding: 2rem;
  padding-bottom: 8rem;
}

.note-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  justify-items: center;
  width: 100%;
}
</style>
