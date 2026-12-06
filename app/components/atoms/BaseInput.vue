<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const { type = 'text', variant = 'box', format } = defineProps<{
  /** Ekran okuyucular için zorunlu; görünür metin placeholder'dır */
  label: string
  type?: 'text' | 'email' | 'password' | 'search' | 'tel'
  variant?: 'box' | 'underline' | 'bare'
  /** Yazılanı kurala uydurur, ör. kart numarasını dörderli gruplar */
  format?: (value: string) => string
}>()
const model = defineModel<string>({
  required: true,
  set: (value) => (format ? format(value) : value),
})

const id = useId()
</script>

<template>
  <label :for="id" class="sr-only">{{ label }}</label>
  <input
    :id="id"
    v-model="model"
    :type="type"
    :placeholder="label"
    v-bind="$attrs"
    class="input"
    :class="`input--${variant}`"
  >
</template>

<style scoped>
.input {
  width: 100%;
  min-width: 0;
  min-height: 46px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  font-size: 16px;
}
.input::placeholder { color: var(--color-ink-muted); opacity: 1; }
.input::-webkit-search-cancel-button { display: none; }
.input--box {
  padding: 10px 14px;
  border: 1px solid var(--color-border);
  background: var(--color-white);
}
/* Tek alanlı arama kutusunda odağı imleç gösterir */
.input--bare:focus-visible { outline: none; }
.input--underline {
  padding: 8px 0;
  border-bottom: 1px solid var(--color-ink);
}
/* Alt çizgili kutuda odak, çerçeve yerine kalınlaşan çizgiyle gösterilir */
.input--underline:focus-visible { outline: none; box-shadow: 0 1px 0 var(--color-ink); }
</style>
