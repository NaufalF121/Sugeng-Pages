<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

const aboutRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);

  ctx = gsap.context(() => {
    gsap.from('.about-bento', {
      scrollTrigger: {
        trigger: aboutRef.value,
        start: 'top 82%',
        once: true,
      },
      y: 28,
      opacity: 0,
      scale: 0.97,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }, aboutRef.value || undefined);
});

onBeforeUnmount(() => {
  ctx?.revert();
});
</script>

<template>
  <section ref="aboutRef" id="about" class="w-full max-w-6xl mx-auto px-6 py-12">
    <div class="about-bento flex items-center justify-between mb-8">
      <div>
        <p class="text-xs font-mono uppercase tracking-widest text-emerald-signal">01 // About</p>
        <h2 class="text-2xl sm:text-3xl font-bold text-ink mt-1">Behind the terminal</h2>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <!-- Bio Bento Card (2 cols) -->
      <div class="about-bento md:col-span-2 rounded-2xl bg-surface border border-border-subtle p-6 sm:p-8 flex flex-col justify-center gap-3 hover:border-border-subtle/80 transition-colors">
        <p class="text-xs font-mono text-emerald-signal uppercase tracking-wider">Bio</p>
        <h3 class="text-xl font-bold text-ink">Naufal Farras Pratama</h3>
        <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
          Currently studying Computer Science at <span class="text-ink font-medium">State University of Surabaya</span>.
          I focus on artificial intelligence and data—especially <span class="text-emerald-signal font-medium">computer vision</span>—and
          enjoy collaborating in fast-paced engineering teams to turn research into real products.
        </p>
      </div>

      <!-- Focus Areas Card (1 col) -->
      <div class="about-bento rounded-2xl bg-surface border border-border-subtle p-6 flex flex-col justify-between gap-4">
        <div>
          <p class="text-xs font-mono text-cyan-glow uppercase tracking-wider">Core Focus</p>
          <h3 class="text-lg font-bold text-ink mt-1">What I build</h3>
        </div>
        <ul class="space-y-3 text-sm text-ink-muted">
          <li class="flex items-center gap-2.5">
            <Icon name="mdi:eye-outline" size="18" class="text-emerald-signal shrink-0" />
            <span>Computer Vision & OCR Pipelines</span>
          </li>
          <li class="flex items-center gap-2.5">
            <Icon name="mdi:brain" size="18" class="text-violet-glow shrink-0" />
            <span>Deep Learning & Model Training</span>
          </li>
          <li class="flex items-center gap-2.5">
            <Icon name="mdi:code-braces" size="18" class="text-cyan-glow shrink-0" />
            <span>Full-Stack Web Applications</span>
          </li>
        </ul>
      </div>

      <!-- Education Spotlight (1 col) -->
      <div class="about-bento rounded-2xl bg-gradient-to-br from-surface via-surface to-emerald-signal/10 border border-border-subtle p-6 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-signal/15 text-emerald-signal text-xs font-mono border border-emerald-signal/20">
            Education
          </span>
          <h3 class="text-lg font-bold text-ink mt-3">State University of Surabaya</h3>
          <p class="text-sm text-ink-muted mt-1.5">
            B.Sc. in Computer Science — exploring computer vision, deep learning, and scalable web systems.
          </p>
        </div>
        <NuxtLink
          to="/project"
          class="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-signal hover:underline"
        >
          <span>See my projects</span>
          <Icon name="mdi:arrow-right" size="14" />
        </NuxtLink>
      </div>

      <!-- Quick Connect (2 cols) -->
      <div class="about-bento md:col-span-2 rounded-2xl bg-surface border border-border-subtle p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p class="text-xs font-mono text-emerald-signal uppercase tracking-wider">Open to Collaborate</p>
          <h3 class="text-lg font-bold text-ink mt-1">Have an AI or web project in mind?</h3>
          <p class="text-sm text-ink-muted mt-1">Reach out via email or check out my code and articles.</p>
        </div>
        <div class="flex flex-wrap gap-2.5 shrink-0">
          <NuxtLink
            to="/about"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated border border-border-subtle text-sm font-medium text-ink hover:border-emerald-signal/60 transition-colors"
          >
            <Icon name="mdi:share-variant-outline" size="16" class="text-emerald-signal" />
            <span>Social Hub</span>
          </NuxtLink>
          <NuxtLink
            to="/blog"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated border border-border-subtle text-sm font-medium text-ink hover:border-cyan-glow/60 transition-colors"
          >
            <Icon name="mdi:post-outline" size="16" class="text-cyan-glow" />
            <span>Read Blog</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
