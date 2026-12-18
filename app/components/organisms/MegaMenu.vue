<script setup lang="ts">
import type { MenuProducts } from '#shared/types/catalog'
import type { NavItem } from '~/utils/navigation'

const { item, products } = defineProps<{
  item: NavItem
  products: MenuProducts
}>()

/** "More" menüsünde soldaki listeden seçilen alt kategori */
const child = ref<NavItem>()
watch(() => item, () => (child.value = item.children?.[0]), { immediate: true })

const current = computed(() => child.value ?? item)
const visible = computed(() => products[current.value.collection ?? ''] ?? [])
const shopLabel = computed(() =>
  current.value.to === SHOP_ALL.to ? SHOP_ALL.label : `Shop ${current.value.label}`,
)
</script>

<template>
  <div class="mega" :class="{ 'mega--split': item.children }">
    <ul v-if="item.children" class="mega__side">
      <li v-for="c in item.children" :key="c.label">
        <NuxtLink
          :to="c.to"
          class="label-text"
          :class="{ 'is-active': c.label === child?.label }"
          @mouseenter="child = c"
          @focus="child = c"
        >
          {{ c.label }}
        </NuxtLink>
      </li>
    </ul>
    <div class="mega__main">
      <div class="mega__products">
        <MenuProductCard v-for="product in visible" :key="product.handle" :product="product" />
      </div>
      <NuxtLink :to="current.to" class="mega__all">{{ shopLabel }}</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.mega {
  max-width: 1320px;
  margin-inline: auto;
  padding: 40px;
}
.mega--split { display: grid; grid-template-columns: 200px 1fr; gap: 40px; }
.mega__side {
  display: grid;
  align-content: start;
  gap: 4px;
  border-right: 1px solid var(--color-border);
}
.mega__side a { display: block; padding: 8px 0; font-size: 11px; color: var(--color-ink-muted); }
.mega__side a.is-active { color: var(--color-ink); text-decoration: underline; text-underline-offset: 5px; }
.mega__products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 220px));
  grid-auto-flow: column;
  justify-content: center;
  gap: 28px;
  min-height: 234px;
}
.mega__all {
  display: block;
  width: fit-content;
  margin: 28px auto 0;
  font-family: var(--font-heading);
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
