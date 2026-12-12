<script setup lang="ts">
const model = defineModel<string>({ required: true })
defineProps<{ autofocus?: boolean }>()
const emit = defineEmits<{ submit: [query: string] }>()

function onSubmit() {
  const query = model.value.trim()
  if (query) emit('submit', query)
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="onSubmit">
    <BaseIcon name="search" />
    <BaseInput v-model="model" type="search" label="Search products" variant="bare" autocomplete="off" :autofocus="autofocus" />
    <button v-if="model" type="button" class="label-text" @click="model = ''">
      Clear
    </button>
  </form>
</template>

<style scoped>
.search {
  display: flex;
  align-items: center;
  gap: 14px;
  border-bottom: 1px solid var(--color-border);
}
button { padding: 8px; font-size: 10px; }
</style>
