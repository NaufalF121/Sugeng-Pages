<template>
  <div class="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent">
    <div ref="progressRef" class="h-full w-full bg-gradient-to-r from-emerald-signal via-cyan-glow to-violet-glow origin-left scale-x-0"></div>
  </div>
  <header class="sticky top-4 z-50 w-full px-4 flex justify-center">
    <nav
      class="flex items-center justify-between gap-3 sm:gap-6 px-4 py-2 rounded-full bg-surface/80 backdrop-blur-xl border border-border-subtle shadow-[0_8px_32px_rgba(0,0,0,0.45)] max-w-3xl w-full"
    >
      <NuxtLink to="/" class="flex items-center gap-2.5 group">
        <span class="relative flex h-2.5 w-2.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-signal opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-signal"></span>
        </span>
        <span class="font-mono text-sm font-semibold tracking-tight text-ink group-hover:text-emerald-signal transition-colors">
          Sugeng.cpp
        </span>
      </NuxtLink>

      <div class="flex items-center gap-1 sm:gap-2">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200"
          :class="
            isActive(item.to)
              ? 'bg-surface-elevated text-emerald-signal border border-border-subtle shadow-inner'
              : 'text-ink-muted hover:text-ink hover:bg-surface-elevated/60 border border-transparent'
          "
          :aria-label="item.label"
          :title="item.label"
        >
          <Icon :name="item.icon" size="16" />
          <span class="hidden sm:inline">{{ item.label }}</span>
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

const route = useRoute();
const progressRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !progressRef.value) return;
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);

  ctx = gsap.context(() => {
    gsap.to(progressRef.value, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });
  });
});

onBeforeUnmount(() => {
  ctx?.revert();
});

const navItems = [
  { to: '/', label: 'Home', icon: 'mdi:home-outline' },
  { to: '/project', label: 'Projects', icon: 'mdi:briefcase-outline' },
  { to: '/blog', label: 'Blog', icon: 'mdi:post-outline' },
  { to: '/about', label: 'Connect', icon: 'mdi:account-circle-outline' },
];

const isActive = (path: string) => {
  if (path === '/') return route.path === '/';
  return route.path.startsWith(path);
};
</script>
