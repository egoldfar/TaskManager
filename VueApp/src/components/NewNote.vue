<template>
  <div class="Add-Note-Form">
    <h2 v-if="edit">Edit Note</h2>
    <h2 v-else>Add New Note</h2>
    <form>
      <label for="note-title">Note Title:</label>
      <input type="text" id="note-title" name="note-title" required v-model="form.title" />
      <br />
      <label for="note-content">Content:</label>
      <br />
      <textarea id="note-content" name="note-content" v-model="form.content"></textarea>
      <button v-if="edit" type="submit" @click.prevent="edited" :disabled="!allFilled">
        Save Changes
      </button>
      <button v-else type="submit" @click.prevent="submited" :disabled="!allFilled">
        Add Note
      </button>
    </form>
  </div>
</template>

<script lang="ts" setup>
import type { Note, color } from '@/types/Note'
import { ref, watch } from 'vue'
import { useNoteStore } from '@/stores/noteStore' 
const emit = defineEmits(['Submit'])
const noteStore = useNoteStore()

const colors: color[] = [
  '#f7d9C4',
  '#C6def1',
  '#c9e4de',
  '#faedcb',
  '#dbcdf0',
  '#f2c6de',
  '#ffb3ba',
  '#fff9b0',
]

const props = defineProps<{
  edit?: string | null
}>()
const notes = noteStore.getNotes
const editObject = props.edit
  ? notes.find((note) => note.Title === props.edit)
  : undefined

const allFilled = ref(false)

const form = ref({
  title: editObject?.Title ?? '',
  content: editObject?.Content ?? '',
})

watch(
  form,
  (newForm) => {
    // Only check required fields: title and milestoneCount must be defined
    const titleFilled = newForm.title !== ''
    const contentFilled = newForm.content !== ''
    allFilled.value = titleFilled && contentFilled
  },
  { deep: true },
)

function submited() {
  const noteColor: color = colors[(notes?.length ?? 0) % colors.length] ?? '#faedcb'
  const New: Note = {
    Title: form.value.title,
    Content: form.value.content,
    Color: noteColor,
  }
  noteStore.addNote(New)
  emit('Submit')
}
function edited() {
  if (!editObject) return
  const updatedNote: Note = {
    Title: form.value.title,
    Content: form.value.content,
    Color: editObject.Color,
  }
  noteStore.editNote(editObject.Title, updatedNote)
  emit('Submit')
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
input,
textarea {
  width: 80%;
  padding: 0.5rem;
  margin: 0.5rem 0;
  border: 1px solid #ccc;
  border-radius: 0.25rem;
  box-sizing: border-box;
}
.Add-Note-Form {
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
