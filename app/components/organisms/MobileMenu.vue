<script setup lang="ts">
const ui = useUiStore()

const groups = MAIN_NAV.flatMap((item) => item.children ?? [item])
const extraLinks = [
  ...UTILITY_NAV,
  { label: 'Account', to: '/account' },
  { label: 'Wishlist', to: '/wishlist' },
  { label: 'FAQ', to: '/pages/faqs' },
  { label: 'Get in Touch', to: '/pages/contact' },
]
</script>

<template>
  <BaseDialog :open="ui.activePanel === 'menu'" label="Menu" placement="left" @close="ui.close('menu')">
    <nav class="menu" aria-label="Mobile">
      <NuxtLink :to="GIFT_GUIDE.to" class="menu__script">{{ GIFT_GUIDE.label }}</NuxtLink>
      <ul class="menu__main">
        <li v-for="item in groups" :key="item.label">
          <NuxtLink :to="item.to" class="label-text">{{ item.label }}</NuxtLink>
        </li>
      </ul>
      <ul>
        <li v-for="link in extraLinks" :key="link.to">
          <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </BaseDialog>
</template>

<style scoped>
.menu { padding: 20px 24px 40px; }
.menu__script { font-family: var(--font-script); font-size: 38px; color: var(--color-terracotta); }
.menu__main { margin: 16px 0; border-block: 1px solid var(--color-border); padding-block: 12px; }
li a { display: block; padding: 11px 0; }
.menu__main a { font-size: 12px; }
</style>
