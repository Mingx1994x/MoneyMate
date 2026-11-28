<script setup lang="ts">
defineProps<{ message: string | null }>()
</script>

<template>
  <div v-if="message" class="border-[3px] border-tomato bg-tomato-soft px-3 py-2.5 text-sm font-bold text-rose-700" role="alert">
    {{ message }}
  </div>
</template>
