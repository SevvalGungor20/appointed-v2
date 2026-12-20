<script setup lang="ts">
import type { FaqGroup } from '#shared/types/content'

defineProps<{ groups: FaqGroup[] }>()

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, '-')
</script>

<template>
  <section class="faq">
    <nav aria-label="Topics">
      <ul>
        <li v-for="group in groups" :key="group.title"><a :href="`#${anchor(group.title)}`">{{ group.title }}</a></li>
      </ul>
    </nav>
    <div class="faq__groups">
      <div v-for="group in groups" :id="anchor(group.title)" :key="group.title" class="faq__group">
        <h2>{{ group.title }}</h2>
        <details v-for="item in group.items" :key="item.question">
          <summary><BaseIcon name="plus" :size="16" class="faq__icon" />{{ item.question }}</summary>
          <div class="faq__answer">
            <p>{{ item.answer }}</p>
            <ArrowLink v-if="item.link" :to="item.link.to">{{ item.link.label }}</ArrowLink>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq { display: grid; grid-template-columns: minmax(160px, 1fr) minmax(0, 2fr); align-items: start; gap: 32px clamp(32px, 6vw, 88px); }
nav { position: sticky; top: 170px; }
nav ul { display: grid; gap: 10px; }
nav a { font-family: var(--font-heading); font-weight: 300; }
nav a:hover { text-decoration: underline; text-underline-offset: 4px; }
.faq__groups { display: grid; gap: 56px; }
/* Bağlantıya basınca başlık yapışkan header'ın altında kalmasın */
.faq__group { scroll-margin-top: 170px; }
h2 { margin-bottom: 12px; font-size: 26px; }
details { border-bottom: 1px solid var(--color-border); }
summary { display: flex; align-items: center; gap: 18px; padding: 20px 0; font-family: var(--font-heading); font-size: 18px; font-weight: 300; list-style: none; cursor: pointer; }
summary::-webkit-details-marker { display: none; }
.faq__icon { flex: none; transition: transform var(--t-fast) var(--ease); }
details[open] .faq__icon { transform: rotate(45deg); }
.faq__answer { display: grid; justify-items: start; gap: 14px; padding: 0 0 24px 34px; font-size: 18px; }
@media (max-width: 767px) {
  .faq { grid-template-columns: minmax(0, 1fr); }
  nav { position: static; }
  .faq__group { scroll-margin-top: 110px; }
}
</style>
