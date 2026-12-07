<script setup lang="ts">
defineProps<{
  heading: string
  columns: string[]
  rows: string[][]
}>()
</script>

<template>
  <table>
    <caption>{{ heading }}</caption>
    <thead>
      <tr><th v-for="column in columns" :key="column" scope="col" class="label-text">{{ column }}</th></tr>
    </thead>
    <tbody>
      <tr v-for="row in rows" :key="row[0]"><td v-for="(cell, i) in row" :key="i">{{ cell }}</td></tr>
    </tbody>
  </table>
</template>

<style scoped>
table { width: 100%; border-collapse: collapse; font-size: 18px; text-align: left; }
caption { margin-bottom: 18px; font-family: var(--font-heading); font-size: clamp(24px, 2.4vw, 30px); font-weight: 300; text-align: left; }
th { font-size: 11px; }
th,
td { padding: 12px 16px 12px 0; border-bottom: 1px solid var(--color-border); vertical-align: top; }
</style>
