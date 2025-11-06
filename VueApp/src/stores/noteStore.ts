import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {Note} from '@/types/Note'

export const useNoteStore = defineStore('notes', () => {
  const notes = ref<Note[]>([
  {
    Title: 'Grocery List',
    Content: 'Milk, Bread, Eggs, Butter',
    Color: '#f7d9C4',
  },
  {
    Title: 'Meeting Notes',
    Content: 'Discuss project timeline and deliverables.',
    Color: '#C6def1',
  },
  {
    Title: 'Ideas for Blog',
    Content: 'Write about Vue 3 Composition API and its benefits.',
    Color: '#c9e4de',
  },
  {
    Title: 'Workout Plan',
    Content:
      'Monday: Chest, Tuesday: Back, Wednesday: Legs. Every day for at least 30 minutes.' +
      ' Remember to stretch before and after workouts. On weekends try to do an hour.',
    Color: '#f2c6de',
  },
])

  const addNote = (note: Note) => {
    notes.value.push(note)
  }

  const removeNote = (title: string) => {
    notes.value = notes.value.filter(note => note.Title !== title)
  }

  const getNotes = computed(() => notes.value)

  const editNote = (title: string, updatedNote: Note) => {
    const index = notes.value.findIndex(note => note.Title === title)
    if (index !== -1) {
      notes.value[index] = updatedNote
    }
  }

  return {
    addNote,
    removeNote,
    editNote,
    getNotes
  }
})