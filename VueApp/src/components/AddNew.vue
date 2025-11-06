<template>
  <div id="Overlay">
    <figure id="formContainer">
      <component
        :is="props.type === 'goal' ? NewGoal : props.type === 'task' ? NewTask : NewNote"
        v-bind="{
          ...(props.edit ? { edit: props.edit } : {}),
        }"
        @Submit="handleSubmit"
      />
      <div id="OverlayClose" @click="closeOverlay">&times;</div>
    </figure>
  </div>
</template>

<script lang="ts" setup>
import NewGoal from '@/components/NewGoal.vue'
import NewTask from '@/components/NewTask.vue'
import NewNote from '@/components/NewNote.vue'


const emit = defineEmits(['FormSubmitted', 'OverlayClosed'])

const props = defineProps<{
  type: 'goal' | 'task' | 'note'
  edit?: string | null
}>()

function closeOverlay() {
  emit('OverlayClosed')
}
function handleSubmit() {
  emit('FormSubmitted')
}

</script>

<style scoped>
#Overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(92, 87, 87, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
#Overlay figure {
  margin: 0;
  background: #fff;
  padding: 1em;
  border-radius: 8px;
  position: relative;
}
#OverlayClose {
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
  width: 1.75rem;
  height: 1.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  line-height: 1;
  color: #fafafa;
  background-color: red;
  cursor: pointer;
  user-select: none;
  border-radius: 0.4rem;
  padding-bottom: 0.35rem;
}
</style>
