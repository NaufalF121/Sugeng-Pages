<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

const connectRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ctx = gsap.context(() => {
    gsap.from('.connect-item', {
      y: 22,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }, connectRef.value || undefined);
});

onBeforeUnmount(() => {
  ctx?.revert();
});
const socials = [
  {
    name: 'GitHub',
    handle: '@NaufalF121',
    desc: 'Open-source code, CV experiments, and web apps',
    icon: 'mdi:github',
    url: 'https://github.com/NaufalF121',
    accent: 'hover:border-ink/60 group-hover:text-ink',
  },
  {
    name: 'LinkedIn',
    handle: 'Naufal Farras Pratama',
    desc: 'Professional profile & academic background',
    icon: 'mdi:linkedin',
    url: 'https://www.linkedin.com/in/naufal-farras-pratama-7467691b7/',
    accent: 'hover:border-cyan-glow/60 group-hover:text-cyan-glow',
  },
  {
    name: 'Instagram',
    handle: '@farraspratama',
    desc: 'Daily updates & snapshots',
    icon: 'mdi:instagram',
    url: 'https://www.instagram.com/farraspratama/',
    accent: 'hover:border-violet-glow/60 group-hover:text-violet-glow',
  },
  {
    name: 'Facebook',
    handle: 'Naufal Farras Pratama',
    desc: 'Connect on Facebook',
    icon: 'mdi:facebook',
    url: 'https://www.facebook.com/naufal.farraspratama/',
    accent: 'hover:border-cyan-glow/60 group-hover:text-cyan-glow',
  },
];
</script>

<template>
  <section ref="connectRef" class="w-full max-w-4xl mx-auto px-6 pt-12 pb-20 min-h-[80vh] flex flex-col justify-center">
    <!-- Profile Header Bento -->
    <div class="connect-item rounded-2xl bg-surface border border-border-subtle p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
      <div class="text-center sm:text-left flex-1">
        <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-signal/10 text-emerald-signal text-xs font-mono border border-emerald-signal/20 mb-2">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-signal"></span>
          <span>Available for collaboration</span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-ink">
          Let's <span class="text-emerald-signal">Connect</span>!
        </h1>
        <p class="text-sm text-ink-muted mt-1">
          Find me across platforms or drop an email directly at <span class="font-mono text-ink">naufalfarras.dev@gmail.com</span>.
        </p>
      </div>
      <a
        href="mailto:naufalfarras.dev@gmail.com"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-signal text-obsidian font-semibold text-sm hover:brightness-110 transition-all shrink-0"
      >
        <Icon name="mdi:email-outline" size="18" />
        <span>Email Me</span>
      </a>
    </div>

    <!-- Social Bento Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <NuxtLink
        v-for="item in socials"
        :key="item.name"
        :to="item.url"
        target="_blank"
        class="connect-item group rounded-2xl bg-surface border border-border-subtle p-5 flex items-center justify-between gap-4 transition-all hover:-translate-y-0.5"
        :class="item.accent"
      >
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-surface-elevated border border-border-subtle flex items-center justify-center text-ink-muted group-hover:text-emerald-signal transition-colors shrink-0">
            <Icon :name="item.icon" size="26" />
          </div>
          <div>
            <h2 class="text-base font-bold text-ink">{{ item.name }}</h2>
            <p class="text-xs font-mono text-emerald-signal">{{ item.handle }}</p>
            <p class="text-xs text-ink-dim mt-0.5">{{ item.desc }}</p>
          </div>
        </div>
        <Icon name="mdi:arrow-top-right" size="18" class="text-ink-dim group-hover:text-ink shrink-0 transition-colors" />
      </NuxtLink>
    </div>
  </section>
</template>
