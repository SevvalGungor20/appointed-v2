<script setup lang="ts">
const { quiz } = defineProps<{ quiz: Quiz }>()
const { started, step, question, finished, results, status, answer, back, restart, retry } = useQuiz(quiz)

// Tükenmiş ürün de önerilir ama söylenir ve alınabilecek en yakın seçenek gösterilir
const summary = computed(() => {
  const [best] = results.value
  if (!best) return ''
  if (best.available) return `We'd start with the ${best.title}. The others are close runners-up.`
  const next = results.value.find((p) => p.available)
  return `The ${best.title} fits you best, but it's sold out right now.${next ? ` The ${next.title} is a close match.` : ''}`
})

// Adım değişince odak yeni başlığa geçer: klavye ve ekran okuyucu kullanan kişi yerini kaybetmez
const heading = useTemplateRef('heading')
watch([started, step], () => heading.value?.focus(), { flush: 'post' })
</script>

<template>
  <section v-if="!finished" class="quiz">
    <img :src="quiz.image" alt="">
    <div class="quiz__panel">
      <template v-if="!started || !question">
        <h1 ref="heading" tabindex="-1">{{ quiz.title }}</h1>
        <p>{{ quiz.intro }}</p>
        <BaseButton variant="neutral" @click="restart">Start the quiz</BaseButton>
      </template>
      <template v-else>
        <p class="label-text">Question {{ step + 1 }} of {{ quiz.questions.length }}</p>
        <progress :value="step" :max="quiz.questions.length" aria-hidden="true" />
        <h1 ref="heading" tabindex="-1">{{ question.title }}</h1>
        <ul>
          <li v-for="(option, i) in question.options" :key="option.label">
            <button type="button" class="quiz__option" @click="answer(i)">{{ option.label }}</button>
          </li>
        </ul>
        <button type="button" class="quiz__link" @click="back">Back</button>
      </template>
    </div>
  </section>

  <section v-else class="results">
    <h1 ref="heading" tabindex="-1">Your best match</h1>
    <div v-if="status === 'error'" role="alert">
      <p>Your results could not be loaded.</p>
      <BaseButton variant="widget" @click="retry()">Try again</BaseButton>
    </div>
    <p v-else-if="!results.length" role="status">Finding your match…</p>
    <template v-else>
      <p>{{ summary }}</p>
      <ProductGrid :products="results" layout="compact" />
    </template>
    <button type="button" class="quiz__link" @click="restart">Take the quiz again</button>
  </section>
</template>

<style scoped>
.quiz { display: grid; grid-template-columns: 1fr 1fr; max-width: 1240px; min-height: 640px; margin-inline: auto; padding: 40px var(--gutter) 96px; }
img { width: 100%; height: 100%; min-height: 0; object-fit: cover; }
.quiz__panel { display: grid; align-content: center; justify-items: center; gap: 20px; padding: 32px clamp(24px, 5vw, 72px); text-align: center; }
h1 { font-size: clamp(28px, 3vw, 38px); }
h1:focus { outline: none; }
p { font-size: 18px; }
.label-text { font-size: 11px; }
progress { width: 160px; height: 2px; border: 0; background: var(--color-border); appearance: none; }
progress::-webkit-progress-bar { background: var(--color-border); }
progress::-webkit-progress-value { background: var(--color-ink); }
progress::-moz-progress-bar { background: var(--color-ink); }
.quiz ul { display: grid; gap: 10px; width: 100%; max-width: 420px; }
.quiz__option { width: 100%; min-height: 52px; padding: 12px 20px; border: 1px solid var(--color-border); background: var(--color-white); font-size: 18px; transition: border-color var(--t-fast) var(--ease); }
.quiz__option:hover { border-color: var(--color-ink); }
.quiz__link { min-height: 40px; text-decoration: underline; text-underline-offset: 4px; }
.results { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 20px; max-width: 1080px; margin-inline: auto; padding: 56px var(--gutter) 112px; text-align: center; }
.results :deep(.grid) { width: 100%; margin-top: 24px; }
[role='alert'] { display: grid; justify-items: center; gap: 14px; }
@media (max-width: 767px) {
  .quiz { grid-template-columns: minmax(0, 1fr); padding: 0 0 64px; }
  img { height: 220px; }
  .quiz__panel { padding: 32px 20px; }
}
</style>
