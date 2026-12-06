<script setup lang="ts">
defineProps<{
  title: string
  open?: boolean
}>()
</script>

<template>
  <!-- Yerel <details>: klavye ve ekran okuyucu desteği tarayıcıdan gelir -->
  <details class="accordion" :open="open">
    <summary class="label-text">
      {{ title }}
      <BaseIcon name="plus" :size="16" class="accordion__icon" />
    </summary>
    <div class="accordion__body"><slot /></div>
  </details>
</template>

<style scoped>
.accordion { border-bottom: 1px solid var(--color-border); }
summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  font-size: 11px;
  list-style: none;
  cursor: pointer;
}
summary::-webkit-details-marker { display: none; }
.accordion__icon { transition: transform var(--t-fast) var(--ease); }
.accordion[open] .accordion__icon { transform: rotate(45deg); }
.accordion__body { padding-bottom: 20px; }
</style>
