<script setup lang="ts">
usePageSeo({ title: 'Notebook Quiz', description: 'Find the notebook that fits the way you write.' })
</script>

<template>
  <QuizFlow :quiz="NOTEBOOK_QUIZ" />
</template>
