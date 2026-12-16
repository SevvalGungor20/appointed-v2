<script setup lang="ts">
const cart = useCartStore()
const ui = useUiStore()
</script>

<template>
  <BaseDialog :open="ui.activePanel === 'cart'" label="Your bag" placement="right" @close="ui.close('cart')">
    <div class="cart">
      <h2>Your Bag<template v-if="cart.count"> ({{ cart.count }})</template></h2>

      <div v-if="!cart.lines.length" class="cart__empty">
        <p>Oops… Your bag is empty</p>
        <BaseButton variant="widget" full :to="SHOP_ALL.to">Start shopping</BaseButton>
      </div>

      <template v-else>
        <FreeShippingBar v-if="cart.shippable" :remaining="cart.freeShippingRemaining" :threshold="FREE_SHIPPING_THRESHOLD" />
        <ul class="cart__lines">
          <CartLineItem
            v-for="line in cart.lines"
            :key="line.key"
            :line="line"
            @update-quantity="cart.setQuantity(line.key, $event)"
            @remove="cart.remove(line.key)"
          />
        </ul>
        <div class="cart__footer">
          <p class="cart__subtotal label-text">
            <span>Subtotal</span><PriceTag :amount="cart.subtotal" size="large" />
          </p>
          <p class="cart__note">Shipping and taxes are calculated at checkout.</p>
          <BaseButton full to="/checkout">Checkout</BaseButton>
          <NuxtLink to="/cart" class="cart__view">View bag</NuxtLink>
        </div>
      </template>
    </div>
  </BaseDialog>
</template>

<style scoped>
.cart {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 24px 24px 20px;
}
h2 {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--color-border);
  font-size: 24px;
}
.cart__empty { padding-top: 48px; text-align: center; }
.cart__empty p { margin-bottom: 32px; font-family: var(--font-heading); font-size: 22px; font-weight: 300; }
.cart__lines { flex: 1; min-height: 0; margin-top: 8px; overflow-y: auto; }
.cart__footer { padding-top: 16px; }
.cart__subtotal { display: flex; align-items: center; justify-content: space-between; font-size: 12px; }
.cart__note { margin: 4px 0 14px; color: var(--color-ink-muted); }
.cart__view { display: block; margin-top: 12px; text-align: center; text-decoration: underline; text-underline-offset: 4px; }
</style>
