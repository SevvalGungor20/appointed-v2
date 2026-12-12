<script setup lang="ts">
import type { ProductImage } from '#shared/types/catalog'

/** Gösterilen görselin sırası; varyant değişince sayfa da değiştirebilir */
const index = defineModel<number>({ required: true })
const { images } = defineProps<{ images: ProductImage[] }>()

/** Son görselden sonra başa döner */
function step(by: number) {
  index.value = (index.value + by + images.length) % images.length
}
</script>

<template>
  <div class="gallery" role="group" aria-label="Product images">
    <div class="gallery__stage" @keydown.left="step(-1)" @keydown.right="step(1)">
      <div class="gallery__track" :style="{ '--index': index }">
        <img
          v-for="(image, i) in images"
          :key="image.src"
          :src="image.src"
          :alt="image.alt"
          :width="image.width"
          :height="image.height"
          :aria-hidden="i !== index"
          :loading="i === index ? 'eager' : 'lazy'"
          :fetchpriority="i === index ? 'high' : 'auto'"
        >
      </div>
      <template v-if="images.length > 1">
        <button type="button" class="gallery__arrow gallery__arrow--prev" aria-label="Previous image" @click="step(-1)">
          <BaseIcon name="arrow-right" :size="20" />
        </button>
        <button type="button" class="gallery__arrow gallery__arrow--next" aria-label="Next image" @click="step(1)">
          <BaseIcon name="arrow-right" :size="20" />
        </button>
        <p class="gallery__count label-text" aria-live="polite">{{ index + 1 }} / {{ images.length }}</p>
      </template>
    </div>
    <ul v-if="images.length > 1" class="gallery__thumbs">
      <li v-for="(image, i) in images" :key="image.src">
        <button
          type="button"
          class="gallery__thumb"
          :aria-label="`Show image ${i + 1} of ${images.length}`"
          :aria-current="i === index"
          @click="index = i"
        >
          <img :src="image.src" alt="" width="64" height="80" loading="lazy">
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.gallery { min-width: 0; }
/* Görseller yan yana durur, seçilen görsele kayılır. Kayan görsel, sayfanın kenar boşluğunun sonuna kadar görünür. */
.gallery__stage { position: relative; overflow: clip; overflow-clip-margin: var(--gutter); }
.gallery__track { display: flex; translate: calc(var(--index) * -100%); transition: translate 500ms var(--ease); }
.gallery__track img { flex: 0 0 100%; min-width: 0; height: auto; max-height: 80vh; object-fit: contain; }
.gallery__arrow {
  position: absolute;
  top: 50%;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  background: rgb(255 255 255 / 0.8);
  translate: 0 -50%;
}
.gallery__arrow:hover { background: var(--color-white); }
.gallery__arrow--prev { left: 12px; }
.gallery__arrow--prev svg { rotate: 180deg; }
.gallery__arrow--next { right: 12px; }
.gallery__count { position: absolute; right: 16px; bottom: 14px; font-size: 11px; color: var(--color-ink-muted); }
.gallery__thumbs { display: flex; gap: 8px; margin-top: 12px; padding: 4px; overflow-x: auto; }
.gallery__thumb { display: block; border-bottom: 1px solid transparent; opacity: 0.6; }
.gallery__thumb img { width: 60px; max-width: none; height: 75px; object-fit: contain; }
.gallery__thumb:hover,
.gallery__thumb[aria-current='true'] { opacity: 1; }
.gallery__thumb[aria-current='true'] { border-color: var(--color-ink); }
</style>
