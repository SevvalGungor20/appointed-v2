<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <BaseDialog :open="ui.activePanel === 'quick-add'" label="Choose options" @close="ui.close('quick-add')">
    <QuickAddProduct v-if="ui.quickAddProduct" :key="ui.quickAddProduct.id" :product="ui.quickAddProduct" />
  </BaseDialog>
</template>
