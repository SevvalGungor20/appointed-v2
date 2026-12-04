<script setup lang="ts">
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()
const isNotFound = computed(() => error.statusCode === 404)

useHead({ title: () => (isNotFound.value ? 'Page not found' : 'Something went wrong') })
</script>

<template>
  <NuxtLayout>
    <section class="error">
      <h1>{{ isNotFound ? 'Page not found' : 'Something went wrong' }}</h1>
      <p v-if="isNotFound">The page you are looking for may have moved.</p>
      <p v-else>Please try again in a moment.</p>
      <BaseButton @click="clearError({ redirect: '/' })">Back to home</BaseButton>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 20px;
  min-height: 50vh;
  padding: 80px 24px;
  text-align: center;
}
h1 { font-size: 40px; }
</style>
