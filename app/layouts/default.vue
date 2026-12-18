<script setup lang="ts">
import type { Panel } from '~/stores/ui'

const ui = useUiStore()
const route = useRoute()
usePromoPrompt()

// Pencerenin kodu ilk açılışta iner, ilk sayfa hafif kalır. Kapanma hareketi bozulmasın diye sonra kaldırılmaz.
const opened = reactive(new Set<Panel>())
watch(() => ui.activePanel, (panel) => panel && opened.add(panel))

// Çekmecedeki bir bağlantıya tıklanınca çekmece kapansın. Filtreler de adresi değiştirir ama
// aynı sayfada kalır: art arda birkaç filtre seçilebilsin diye o çekmece açık bırakılır.
watch([() => route.path, () => route.fullPath], ([path], [oldPath]) => {
  if (path !== oldPath || ui.activePanel !== 'filters') ui.closeAll()
})
// Ödeme sayfası başka layout kullanır; geri dönünce eski pencere açık kalmasın
onBeforeUnmount(() => ui.closeAll())
</script>

<template>
  <div>
    <a href="#main" class="skip-link">Skip to content</a>
    <AnnouncementBar :messages="ANNOUNCEMENTS" />
    <SiteHeader :overlay="route.meta.headerOverlay" />
    <main id="main" tabindex="-1">
      <slot />
    </main>
    <SiteFooter />

    <FloatingWidgets />
    <LazyMobileMenu v-if="opened.has('menu')" />
    <LazySearchPanel v-if="opened.has('search')" />
    <LazyCartDrawer v-if="opened.has('cart')" />
    <LazyQuickAddModal v-if="opened.has('quick-add')" />
    <LazyPromoModal v-if="opened.has('promo')" />
    <LazyLoginModal v-if="opened.has('login')" />
    <p class="toast label-text" :class="{ 'is-visible': ui.toast }" role="status">{{ ui.toast }}</p>
  </div>
</template>

<style scoped>
main { min-height: 50vh; outline: none; }
.skip-link {
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 100;
  padding: 10px 16px;
  background: var(--color-white);
  translate: 0 -80px;
}
.skip-link:focus { translate: 0 0; }
.toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  z-index: 60;
  padding: 14px 24px;
  background: var(--color-espresso);
  color: var(--color-white);
  font-size: 11px;
  white-space: nowrap;
  opacity: 0;
  translate: -50% 12px;
  pointer-events: none;
}
/* Geçiş yalnızca görünürken: kaybolurken yazı silindiği için boş bir kutu solardı */
.toast.is-visible { opacity: 1; translate: -50% 0; transition: opacity var(--t-fast), translate var(--t-fast); }
</style>
