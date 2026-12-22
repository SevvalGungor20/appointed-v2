<script setup lang="ts">
usePageSeo({ title: 'Planner Quiz', description: 'Find the planner format that fits the way you plan.' })
</script>

<template>
  <QuizFlow :quiz="PLANNER_QUIZ" />
</template>
