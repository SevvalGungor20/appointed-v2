import type { ProductListResponse } from '#shared/types/catalog'

/** Testin adımları, cevapları ve önerilen ürünleri */
export function useQuiz(quiz: Quiz) {
  const { apiBase } = useRuntimeConfig().public
  const started = ref(false)
  const answers = ref<number[]>([])

  const step = computed(() => answers.value.length)
  const question = computed(() => quiz.questions[step.value])
  const finished = computed(() => step.value === quiz.questions.length)

  // Öneriler ancak test bitince istenir
  const { data, status, execute } = useFetch<ProductListResponse>(`${apiBase}/products`, {
    query: computed(() => ({ handles: rankQuizResults(quiz, answers.value).join(',') })),
    immediate: false,
    watch: false,
  })
  const results = computed(() => data.value?.items ?? [])

  async function answer(option: number) {
    answers.value = [...answers.value, option]
    if (finished.value) await execute()
  }

  function back() {
    if (answers.value.length) answers.value = answers.value.slice(0, -1)
    else started.value = false
  }

  function restart() {
    answers.value = []
    started.value = true
    data.value = undefined
  }

  return { started, step, question, finished, results, status, answer, back, restart, retry: execute }
}
