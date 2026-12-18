<script setup lang="ts">
const { status, subscribe } = useNewsletter()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__intro">
        <h2>Stay in Touch</h2>
        <p>Product news, planning ideas, and the occasional offer, sent to your inbox.</p>
        <NewsletterForm :status="status" @subscribe="subscribe" />
        <h3>General Inquiries:</h3>
        <a href="mailto:hello@appointed.co">hello@appointed.co</a>
        <h3>Custom &amp; Volume Inquiries:</h3>
        <a href="mailto:custom@appointed.co">custom@appointed.co</a>
      </div>
      <nav class="footer__nav" aria-label="Footer">
        <div v-for="group in FOOTER_NAV" :key="group.title">
          <h3>{{ group.title }}</h3>
          <ul>
            <li v-for="link in group.links" :key="link.label">
              <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="footer__legal">
      <ul class="footer__social">
        <li v-for="link in SOCIAL_NAV" :key="link.icon">
          <a :href="link.href" target="_blank" rel="noopener" :aria-label="`Appointed on ${link.label} (opens in a new tab)`">
            <BaseIcon :name="link.icon" :size="18" :filled="link.icon === 'facebook' || link.icon === 'twitter'" />
          </a>
        </li>
      </ul>
      <NuxtLink v-for="link in LEGAL_NAV" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      <span>Student project, not affiliated with Appointed.</span>
    </div>
  </footer>
</template>

<style scoped>
.footer { padding: 80px 40px 96px; background: var(--color-surface); }
.footer__inner {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 64px;
  max-width: 1300px;
  margin-inline: auto;
}
h2 { margin-bottom: 12px; font-size: 40px; }
.footer__intro p { max-width: 335px; color: var(--color-ink-muted); }
.footer__intro form { max-width: 440px; margin: 32px 0 48px; }
.footer__intro h3 { margin: 22px 0 8px; font-size: 16px; }
.footer__intro a { font-family: var(--font-heading); font-weight: 300; }
.footer__nav { display: grid; grid-template-columns: 1fr 1fr; gap: 40px 32px; }
.footer__nav h3 { margin-bottom: 10px; font-size: 20px; }
.footer__nav a { display: inline-block; padding: 2px 0; color: var(--color-ink-muted); font-weight: 500; }
.footer a:hover { opacity: 0.6; }
.footer__legal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  max-width: 1300px;
  margin: 40px auto 0;
  color: var(--color-ink-muted);
}
.footer__social { display: flex; gap: 10px; margin: 0 auto 0 -13px; color: var(--color-ink); }
.footer__social a { display: grid; place-items: center; width: 44px; height: 44px; }
@media (max-width: 760px) {
  .footer { padding: 56px 20px 96px; }
  .footer__inner { grid-template-columns: 1fr; }
  .footer__social { width: 100%; }
}
</style>
