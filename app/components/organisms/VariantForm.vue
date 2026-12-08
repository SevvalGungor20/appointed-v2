<script setup lang="ts">
import type { Product, ProductVariant } from '#shared/types/catalog'

/** Seçenekler + monogram + adet + sepete ekle. Seçimin kendisi üst bileşende durur. */
const selection = defineModel<string[]>({ required: true })
const { product, variant } = defineProps<{
  product: Product
  variant: ProductVariant | undefined
}>()

const cart = useCartStore()
const ui = useUiStore()
const quantity = ref(1)
const initials = ref('')

const wantsMonogram = computed(() => selection.value.includes(MONOGRAM_VALUE))
watch(() => product.id, () => {
  quantity.value = 1
  initials.value = ''
})
const formatInitials = (value: string) => value.replace(/[^a-z]/gi, '').slice(0, 3).toUpperCase()

function addToCart() {
  if (!variant?.available) return
  cart.add(product, variant, quantity.value, wantsMonogram.value ? initials.value : '')
  ui.open('cart')
}
</script>

<template>
  <form class="variant-form" @submit.prevent="addToCart">
    <OptionPicker
      v-for="(option, i) in product.options"
      :key="option.name"
      :model-value="selection[i] ?? ''"
      :option="option"
      :unavailable="unavailableValues(product, selection, i)"
      @update:model-value="selection = selection.with(i, $event)"
    />
    <div v-if="wantsMonogram">
      <BaseInput v-model="initials" label="Your initials" :format="formatInitials" required autocomplete="off" />
      <p class="variant-form__hint">Up to 3 letters. Personalized items are final sale.</p>
    </div>
    <div class="variant-form__buy">
      <QuantitySelector v-model="quantity" />
      <BaseButton type="submit" variant="neutral" full :disabled="!variant?.available">
        {{ variant?.available ? 'Add to cart' : 'Sold out' }}
      </BaseButton>
    </div>
  </form>
</template>

<style scoped>
.variant-form { display: grid; gap: 20px; }
.variant-form__hint { margin-top: 6px; color: var(--color-ink-muted); }
.variant-form__buy { display: flex; gap: 10px; }
</style>
