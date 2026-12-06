<script setup lang="ts">
/**
 * Bütün çekmece ve pencerelerin temeli (kapatma ikonu + içerik). Yerel <dialog> kullanır: odağı içeride tutma,
 * Escape ile kapanma ve arkadaki sayfayı pasifleştirme tarayıcıdan gelir.
 */
const { open, placement = 'center' } = defineProps<{
  open: boolean
  label: string
  placement?: 'center' | 'small' | 'left' | 'right' | 'top' | 'corner-left' | 'corner-right'
}>()
const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef('dialog')
// İçerik ilk açılışta oluşturulur; kapanma animasyonu bozulmasın diye sonra kaldırılmaz
const rendered = ref(false)

async function sync() {
  if (open) {
    rendered.value = true
    await nextTick()
    if (open && !dialog.value?.open) dialog.value?.showModal()
  } else {
    dialog.value?.close()
  }
}

onMounted(sync)
watch(() => open, sync)
</script>

<template>
  <dialog
    ref="dialog"
    :class="`dialog--${placement}`"
    :aria-label="label"
    @close="emit('close')"
    @click.self="emit('close')"
  >
    <div v-if="rendered" class="dialog__content">
      <button type="button" class="dialog__close" aria-label="Close" @click="emit('close')">
        <BaseIcon name="close" />
      </button>
      <slot />
    </div>
  </dialog>
</template>

<style scoped>
/* --hidden: kapalıyken durduğu yer, --time: hareketin süresi. İkisini de pencerenin türü belirler. */
dialog {
  --time: var(--t-base);
  max-width: none;
  max-height: none;
  padding: 0;
  border: 0;
  background: var(--color-bg);
  color: var(--color-ink);
  overscroll-behavior: contain;
  opacity: 0;
  translate: var(--hidden);
  transition:
    translate var(--time) var(--ease),
    opacity var(--time) var(--ease),
    overlay var(--time) allow-discrete,
    display var(--time) allow-discrete;
}
dialog[open] { opacity: 1; translate: 0 0; }
@starting-style {
  dialog[open] { opacity: 0; translate: var(--hidden); }
}

dialog::backdrop {
  background: rgb(26 25 25 / 0.4);
  opacity: 0;
  transition:
    opacity var(--time) var(--ease),
    overlay var(--time) allow-discrete,
    display var(--time) allow-discrete;
}
dialog[open]::backdrop { opacity: 1; }
@starting-style {
  dialog[open]::backdrop { opacity: 0; }
}

.dialog__content { position: relative; min-height: 100%; }
.dialog__close {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
}

.dialog--left,
.dialog--right {
  --time: var(--t-quick);
  width: min(420px, 100vw);
  height: 100dvh;
}
.dialog--left { --hidden: -100% 0; margin: 0 auto 0 0; }
.dialog--right { --hidden: 100% 0; margin: 0 0 0 auto; }
.dialog--left .dialog__content,
.dialog--right .dialog__content { height: 100%; }

.dialog--top {
  --hidden: 0 20px;
  width: min(640px, calc(100vw - 24px));
  max-height: calc(100dvh - 120px);
  margin: 104px auto auto;
}
.dialog--top .dialog__close { top: 15px; right: 12px; }

.dialog--center {
  --hidden: 0 10%;
  --time: 350ms;
  width: min(860px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  margin: auto;
}

.dialog--small {
  --hidden: 0 16px;
  width: min(460px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  margin: auto;
}

.dialog--corner-left,
.dialog--corner-right {
  --hidden: 0 16px;
  width: min(360px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
}
.dialog--corner-left { margin: auto auto 16px 16px; }
.dialog--corner-right { margin: auto 16px 16px auto; }
</style>
