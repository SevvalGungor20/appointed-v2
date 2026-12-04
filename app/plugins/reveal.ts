import type { Directive } from 'vue'

/** Hareketin türü: uzaklık ve süreler main.css içindeki [data-reveal] kurallarındadır */
type RevealKind = 'title' | 'card' | 'image' | 'label' | 'side'
type RevealDirective = Directive<HTMLElement, number | undefined, string, RevealKind>

declare module 'vue' {
  interface GlobalDirectives {
    vReveal: RevealDirective
  }
}

/**
 * Ekrana ilk girişte beliren öğeler: <h2 v-reveal:title>, <li v-reveal:card="2"> (sayı, sıradaki yeri: her adım 100 ms).
 * Öğe HTML'de görünür gelir, yalnızca ekranın altındaysa gizlenir: JavaScript çalışmazsa hiçbir içerik kaybolmaz,
 * ilk ekrandakiler de yanıp sönmez.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const waiting = new WeakMap<Element, { kind: string; order: number }>()
  // Alan yukarı doğru sınırsızdır: hızlı kaydırmada atlanan öğe de "geçildi" sayılıp belirir, gizli kalmaz
  const observer = import.meta.client
    ? new IntersectionObserver(onChange, { rootMargin: '1000000px 0px 0px 0px' })
    : undefined

  function onChange(entries: IntersectionObserverEntry[]) {
    for (const { target, isIntersecting } of entries) {
      const el = target as HTMLElement
      const info = waiting.get(el)
      if (!info) continue
      if (!isIntersecting) {
        el.dataset.reveal = info.kind
        el.style.setProperty('--reveal-delay', `${info.order * 100}ms`)
        continue
      }
      waiting.delete(el)
      observer?.unobserve(el)
      if (!el.dataset.reveal) continue
      el.dataset.revealed = ''
      el.addEventListener('transitionend', clean)
    }
  }

  /** Hareket bitince öğede iz kalmaz. Üzerine gelme gibi iç geçişler de bu olayı gönderir, onlar atlanır. */
  function clean(event: TransitionEvent) {
    const el = event.currentTarget as HTMLElement
    if (event.target !== el || event.propertyName !== 'translate') return
    el.removeEventListener('transitionend', clean)
    delete el.dataset.reveal
    delete el.dataset.revealed
    el.style.removeProperty('--reveal-delay')
  }

  const reveal: RevealDirective = {
    mounted(el, { arg = 'title', value = 0 }) {
      waiting.set(el, { kind: arg, order: value })
      observer?.observe(el)
    },
    beforeUnmount: (el) => observer?.unobserve(el),
    getSSRProps: () => ({}),
  }
  nuxtApp.vueApp.directive('reveal', reveal)
})
