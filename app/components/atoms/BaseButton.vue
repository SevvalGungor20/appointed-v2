<script setup lang="ts">
import { NuxtLink } from '#components'

type ButtonVariant = 'dark' | 'neutral' | 'widget' | 'light' | 'outline-light'

const { variant = 'dark', type = 'button', full = false, disabled = false, to } = defineProps<{
  variant?: ButtonVariant
  type?: 'button' | 'submit'
  full?: boolean
  disabled?: boolean
  /** Verilirse buton yerine sayfa bağlantısı çizilir */
  to?: string
}>()
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    v-bind="to ? { to } : { type, disabled }"
    class="btn label-text"
    :class="[`btn--${variant}`, { 'btn--full': full }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 46px;
  padding: 12px 32px;
  border: 1px solid transparent;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-align: center;
  transition:
    background-color var(--t-fast) var(--ease),
    color var(--t-fast) var(--ease);
}
.btn--dark { background: var(--color-espresso); color: var(--color-white); }
.btn--neutral { background: var(--color-neutral); color: var(--color-white); }
.btn--widget { background: var(--color-widget); color: var(--color-ink); }
.btn--light { background: var(--color-white); color: var(--color-neutral); }
.btn--outline-light { border-color: currentColor; color: var(--color-white); }
.btn--full { width: 100%; }

.btn--dark:hover { background: #3f2f2f; }
.btn--neutral:hover,
.btn--widget:hover,
.btn--light:hover { background: var(--color-espresso); color: var(--color-white); }
.btn--outline-light:hover { background: var(--color-white); color: var(--color-ink); }

.btn:disabled {
  background: var(--color-border);
  color: var(--color-neutral);
  cursor: not-allowed;
}
</style>
