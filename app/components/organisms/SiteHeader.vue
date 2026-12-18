<script setup lang="ts">
import type { NavItem } from '~/utils/navigation'

const { overlay = false } = defineProps<{
  /** Ana sayfada header, hero görselinin üzerinde şeffaf durur */
  overlay?: boolean
}>()

const auth = useAuthStore()
const catalog = useCatalogStore()
const cart = useCartStore()
const wishlist = useWishlistStore()
const ui = useUiStore()
const route = useRoute()

// Menü görselleri ilk HTML'i ağırlaştırmasın diye yalnızca tarayıcıda yüklenir;
// bağlantılar bu veri gelmese de çalışır
const { loadMenu } = useCatalogLists()
onMounted(() => loadMenu().catch(() => {}))

// ref() nesneyi proxy'ye sarar ve şablondaki "openItem === item" hiç doğru olmazdı
const openItem = shallowRef<NavItem | null>(null)
const closeMenu = () => (openItem.value = null)
watch(() => route.fullPath, closeMenu)

// "More" ile geniş ekran bağlantıları birbirinin yerine geçer; hangisinin görüneceğine CSS karar verir
const mainLinks = [
  ...MAIN_NAV.map((item) => ({ item, size: item.children ? 'header__link--narrow' : '' })),
  ...WIDE_NAV.map((item) => ({ item, size: 'header__link--wide' })),
]

const scrolled = useScrolled(40)
const transparent = computed(() => overlay && !scrolled.value && !openItem.value)
</script>

<template>
  <header
    class="header"
    :class="{ 'header--overlay': overlay, 'is-transparent': transparent }"
    @mouseleave="closeMenu"
    @keydown.esc="closeMenu"
  >
    <div class="header__bar">
      <div class="header__top">
        <button type="button" class="header__icon header__burger" aria-label="Open menu" @click="ui.open('menu')">
          <BaseIcon name="menu" :size="22" />
        </button>
        <nav class="header__utility" aria-label="Utility">
          <NuxtLink v-for="link in UTILITY_NAV" :key="link.to" :to="link.to" class="label-text">
            {{ link.label }}
          </NuxtLink>
        </nav>

        <NuxtLink to="/" class="header__logo" aria-label="Appointed home"><BrandLogo /></NuxtLink>

        <div class="header__actions">
          <button type="button" class="header__icon" aria-label="Open search" @click="ui.open('search')">
            <BaseIcon name="search" :size="22" />
          </button>
          <button
            v-if="auth.status === 'ready' && !auth.user"
            type="button"
            class="header__icon header__icon--wide"
            aria-label="Sign in"
            @click="ui.open('login')"
          >
            <BaseIcon name="account" :size="22" />
          </button>
          <NuxtLink v-else to="/account" class="header__icon header__icon--wide" aria-label="Account">
            <BaseIcon name="account" :size="22" />
          </NuxtLink>
          <NuxtLink
            to="/wishlist"
            class="header__icon header__icon--wide"
            :aria-label="`Wishlist (${wishlist.count})`"
          >
            <IconCount icon="heart" :count="wishlist.count" />
          </NuxtLink>
          <button
            type="button"
            class="header__icon"
            :aria-label="`Open bag (${cart.count})`"
            @click="ui.open('cart')"
          >
            <IconCount icon="bag" :count="cart.count" />
          </button>
        </div>
      </div>

      <nav class="header__main" aria-label="Main">
        <NuxtLink :to="GIFT_GUIDE.to" class="header__script" @mouseenter="closeMenu" @focus="closeMenu">
          {{ GIFT_GUIDE.label }}
        </NuxtLink>
        <NuxtLink
          v-for="{ item, size } in mainLinks"
          :key="item.label"
          :to="item.to"
          class="header__link label-text"
          :class="[size, { 'is-open': openItem === item }]"
          :aria-expanded="openItem === item"
          aria-controls="mega-menu"
          @mouseenter="openItem = item"
          @focus="openItem = item"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
    </div>

    <Transition name="mega">
      <div v-if="openItem" id="mega-menu" class="header__mega">
        <MegaMenu :item="openItem" :products="catalog.menu" />
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
}
/* Yer kaplamaz, böylece hero görseli header'ın altından başlar */
.header--overlay { height: 0; }

.header__bar {
  position: relative;
  z-index: 1;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg);
  transition:
    background-color var(--t-quick) ease-in-out,
    border-color var(--t-quick) ease-in-out,
    color var(--t-quick) ease-in-out;
}
.is-transparent .header__bar:not(:hover) {
  border-color: transparent;
  background: transparent;
  color: var(--color-white);
}

.header__top {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  max-width: 1440px;
  margin-inline: auto;
  padding: 10px 40px 0;
}
.header__utility { display: flex; gap: clamp(14px, 2vw, 32px); }
.header__utility a { font-size: 10px; letter-spacing: 0.06em; white-space: nowrap; }
.header__utility a:hover { text-decoration: underline; text-underline-offset: 4px; }

.header__actions { display: flex; justify-content: flex-end; gap: 4px; }
.header__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
}
.header__burger { display: none; }

.header__main {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(14px, 2.4vw, 44px);
  padding: 0 24px;
}
.header__link {
  position: relative;
  padding: 16px 0;
  font-size: 11px;
  letter-spacing: 0.06em;
  white-space: nowrap;
}
.header__link::after {
  content: '';
  position: absolute;
  inset: auto 0 10px;
  height: 1px;
  background: currentColor;
  scale: 0 1;
  transition: scale var(--t-fast) var(--ease);
}
.header__link.is-open::after { scale: 1; }
.header__script {
  font-family: var(--font-script);
  font-size: 32px;
  line-height: 1;
  white-space: nowrap;
  color: var(--color-terracotta);
}
.is-transparent .header__bar:not(:hover) .header__script { color: inherit; }

.header__mega {
  position: absolute;
  inset: 100% 0 auto;
  background: var(--color-white);
  box-shadow: 0 24px 40px rgb(0 0 0 / 0.08);
}
.header--overlay .header__mega { inset: auto 0 auto; }
.mega-enter-active,
.mega-leave-active { transition: opacity var(--t-quick) ease-in-out; }
.mega-enter-from,
.mega-leave-to { opacity: 0; }

.header__link--wide { display: none; }
@media (min-width: 1360px) {
  .header__link--wide { display: block; }
  .header__link--narrow { display: none; }
}

@media (max-width: 989px) {
  .header__top { padding: 8px 12px; }
  .header__burger { display: grid; }
  .header__utility,
  .header__main,
  .header__mega,
  .header__icon--wide { display: none; }
}
</style>
