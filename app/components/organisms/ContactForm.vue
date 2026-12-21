<script setup lang="ts">
const { form, errors, status, submit } = useContactForm()
const topics = [{ value: '', label: 'Topic' }, ...CONTACT_TOPICS.map((topic) => ({ value: topic, label: topic }))]
</script>

<template>
  <div v-if="status === 'success'" class="sent" role="status">
    <h2>Thank you</h2>
    <p>Your message was saved. This is a student demo, so nobody will reply by email.</p>
    <BaseButton :to="SHOP_ALL.to">Continue shopping</BaseButton>
  </div>
  <FormShell
    v-else
    class="contact"
    submit-label="Send message"
    :pending="status === 'pending'"
    :error="status === 'error' ? 'Your message could not be sent. Please try again.' : ''"
    @submit="submit"
  >
    <FormField v-model="form.name" label="Name" autocomplete="name" :error="errors.name" />
    <FormField v-model="form.email" type="email" label="Email" autocomplete="email" :error="errors.email" />
    <FormField v-model="form.topic" label="Topic" :options="topics" :error="errors.topic" />
    <FormField v-model="form.message" label="Message" multiline maxlength="2000" :error="errors.message" />
  </FormShell>
</template>

<style scoped>
.contact { max-width: 560px; margin-inline: auto; }
.sent { display: grid; justify-items: center; gap: 18px; text-align: center; }
h2 { font-size: 30px; }
.sent p { font-size: 18px; }
</style>
