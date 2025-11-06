<template>
  <div class="grid grid-cols-2 gap-3">
    <div class="flex items-center gap-2">
      <div class="w-3 h-3 rounded-full" style="background-color: #3b82f6"></div>
      <span class="text-xs text-gray-700">Low</span>
    </div>
    <div class="flex items-center gap-2">
      <div class="w-3 h-3 rounded-full" style="background-color: #f59e0b"></div>
      <span class="text-xs text-gray-700">Medium</span>
    </div>
    <div class="flex items-center gap-2">
      <div class="w-3 h-3 rounded-full" style="background-color: #ef4444"></div>
      <span class="text-xs text-gray-700">High</span>
    </div>
    <div class="flex items-center gap-2">
      <div class="w-3 h-3 rounded-full" style="background-color: #10b981"></div>
      <span class="text-xs text-gray-700">Completed</span>
    </div>
    <div class="flex items-center gap-2">
      <div class="w-3 h-3 rounded-full" style="background-color: #6b7280"></div>
      <span class="text-xs text-gray-700">Unknown </span>
    </div>
    <div v-if="goals" class="flex items-center gap-2">
      <div
        class="w-3 h-3 rounded-full"
        style="background: linear-gradient(135deg, #c0c0c0 50%, #ffd700 50%)"
      ></div>
      <span class="text-xs text-gray-700">Goal</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  goals: boolean
}>()
</script>
