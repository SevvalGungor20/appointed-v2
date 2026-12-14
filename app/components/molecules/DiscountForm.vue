<script setup lang="ts">
const { applied, invalid = false } = defineProps<{
  /** Uygulanmış kod, yoksa null */
  applied: string | null
  invalid?: boolean
}>()
const emit = defineEmits<{ apply: [code: string]; remove: [] }>()

const code = ref('')
function submit() {
  if (code.value.trim()) emit('apply', code.value)
}
</script>

<template>
  <p v-if="applied" class="applied">
    Code <strong>{{ applied }}</strong> applied
    <button type="button" @click="emit('remove')">Remove</button>
  </p>
  <form v-else @submit.prevent="submit">
    <div class="row">
      <BaseInput v-model="code" label="Discount code" autocomplete="off" />
      <BaseButton type="submit" variant="neutral">Apply</BaseButton>
    </div>
    <p v-if="invalid" role="alert">This code isn't valid.</p>
  </form>
</template>

<style scoped>
.row { display: flex; gap: 8px; }
[role='alert'] { margin-top: 6px; color: var(--color-terracotta); }
.applied { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px; }
.applied button { margin-left: auto; padding: 6px 0; text-decoration: underline; text-underline-offset: 3px; }
</style>
