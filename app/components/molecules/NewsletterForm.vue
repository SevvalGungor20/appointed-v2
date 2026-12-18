<script setup lang="ts">
/** Yalnızca arayüz: kaydı kimin, nereye yapacağına üst bileşen karar verir. */
const { status = 'idle' } = defineProps<{
  status?: 'idle' | 'pending' | 'success' | 'error'
}>()
const emit = defineEmits<{ subscribe: [email: string] }>()

const email = ref('')
const message = computed(() => {
  if (status === 'success') return 'Thank you for joining us.'
  if (status === 'error') return 'Something went wrong. Please try again.'
  return ''
})
</script>

<template>
  <form @submit.prevent="emit('subscribe', email.trim())">
    <div class="row">
      <BaseInput v-model="email" type="email" label="Your email" variant="underline" autocomplete="email" required />
      <button type="submit" aria-label="Subscribe" :disabled="status === 'pending'">
        <BaseIcon name="arrow-right" />
      </button>
    </div>
    <p role="status" class="message">{{ message }}</p>
  </form>
</template>

<style scoped>
.row { position: relative; }
.row :deep(input::placeholder) {
  font-family: var(--font-label);
  font-size: 11px;
  font-stretch: 125%;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
button {
  position: absolute;
  inset: 0 0 0 auto;
  width: 44px;
  display: grid;
  place-items: center end;
}
.message { min-height: 24px; margin-top: 6px; color: var(--color-terracotta); }
</style>
