<template>
    
    <div class="button" @click="emit('click')">
      <img :src="imageSrc" :alt="altText" style="width: 4rem" />
      <span style="color: #48e1b1; font-family: 'Comic Sans MS', cursive; font-size: 1rem"
        >{{ buttonText }}</span
      >
    </div>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue'
const emit = defineEmits<{
  (e: 'click'): void
}>()

defineProps({
    imageSrc: {
        type: String,
        required: false
    },
    altText: {
        type: String,
        required: false
    },
    buttonText: {
        type: String,
        required: false
    }
});

</script>

<style scoped>
.button {
  position: fixed;
  right: 2rem;
  bottom: 2rem;
  display: flex;
  align-items: center;
  gap: -0.5rem;
  background: white;
  border-radius: 2rem;
  outline: 2px solid #48e1b1;
  box-shadow: 0 2px 8px rgba(72, 225, 177, 0.15);
  padding: 0.75rem 0.5rem;
  z-index: 100;
}
</style>