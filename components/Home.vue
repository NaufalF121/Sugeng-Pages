<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import TypeIt from 'typeit';
import gsap from 'gsap';

const heroRef = ref<HTMLElement | null>(null);
const cardRef = ref<HTMLElement | null>(null);
const glowRef = ref<HTMLElement | null>(null);

let typeItInstance: any = null;
let ctx: gsap.Context | null = null;
let rotXTo: ((v: number) => void) | null = null;
let rotYTo: ((v: number) => void) | null = null;
let glowXTo: ((v: number) => void) | null = null;
let glowYTo: ((v: number) => void) | null = null;

const onCardMove = (e: MouseEvent) => {
  if (!cardRef.value || !rotXTo || !rotYTo) return;
  const rect = cardRef.value.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  rotYTo((x - 0.5) * 16);
  rotXTo((0.5 - y) * 16);
  if (glowXTo && glowYTo) {
    glowXTo(e.clientX - rect.left - 96);
    glowYTo(e.clientY - rect.top - 96);
  }
};

const onCardLeave = () => {
  if (rotXTo && rotYTo) {
    rotXTo(0);
    rotYTo(0);
  }
};

onMounted(() => {
  typeItInstance = new TypeIt('#interest', {
    speed: 75,
    waitUntilVisible: true,
    loop: true,
  })
    .type('<span class="bg-clip-text text-transparent bg-gradient-to-r from-emerald-signal to-cyan-glow font-semibold">Software Engineering</span>')
    .pause(1200)
    .delete(20)
    .type('<span class="bg-clip-text text-transparent bg-gradient-to-r from-cyan-glow to-violet-glow font-semibold">Artificial Intelligence</span>')
    .pause(1200)
    .delete(23)
    .type('<span class="bg-clip-text text-transparent bg-gradient-to-r from-violet-glow to-emerald-signal font-semibold">Computer Vision</span>')
    .pause(1200)
    .delete(15)
    .type('<span class="bg-clip-text text-transparent bg-gradient-to-r from-emerald-signal to-cyan-glow font-semibold">Data Science</span>')
    .pause(1200)
    .delete(12)
    .go();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-stagger', {
      y: 32,
      opacity: 0,
      duration: 0.85,
      stagger: 0.11,
      clearProps: 'transform,opacity',
    }).from(
      '.hero-card',
      {
        y: 36,
        opacity: 0,
        scale: 0.94,
        duration: 0.9,
        clearProps: 'transform,opacity',
      },
      '-=0.5'
    );

    gsap.to('.hero-float', {
      y: -8,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    if (cardRef.value) {
      gsap.set(cardRef.value, { transformPerspective: 900, transformStyle: 'preserve-3d' });
      rotXTo = gsap.quickTo(cardRef.value, 'rotationX', { duration: 0.35, ease: 'power2.out' });
      rotYTo = gsap.quickTo(cardRef.value, 'rotationY', { duration: 0.35, ease: 'power2.out' });
    }
    if (glowRef.value) {
      glowXTo = gsap.quickTo(glowRef.value, 'x', { duration: 0.3, ease: 'power2.out' });
      glowYTo = gsap.quickTo(glowRef.value, 'y', { duration: 0.3, ease: 'power2.out' });
    }
  }, heroRef.value || undefined);
});

onBeforeUnmount(() => {
  if (typeItInstance && typeof typeItInstance.destroy === 'function') {
    typeItInstance.destroy();
  }
  ctx?.revert();
});
</script>

<template>
  <section ref="heroRef" id="home" class="w-full max-w-6xl mx-auto px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <!-- Left: Hero Copy -->
      <div class="lg:col-span-7 flex flex-col items-start gap-6">
        <div class="hero-stagger inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-subtle text-xs font-mono text-ink-muted">
          <span class="text-emerald-signal">~/sugeng.cpp</span>
          <span class="text-border-subtle">•</span>
          <span>CS @ State University of Surabaya</span>
        </div>

        <h1 class="hero-stagger text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-ink">
          Hey, I'm
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-emerald-signal via-cyan-glow to-violet-glow">
            Naufal
          </span>
          <span class="inline-block ml-2">🍀</span>
        </h1>

        <p class="hero-stagger text-lg sm:text-2xl font-mono text-ink-muted min-h-[2.25rem]">
          Interested in <span id="interest"></span>
        </p>

        <p class="hero-stagger text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed">
          Building intelligent computer vision systems, deep learning pipelines, and clean full-stack web applications.
        </p>

        <div class="hero-stagger flex flex-wrap items-center gap-4 pt-2">
          <a
            href="mailto:naufalfarras.dev@gmail.com"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-signal text-obsidian font-semibold text-sm hover:brightness-110 transition-all shadow-[0_0_24px_rgba(16,185,129,0.25)]"
          >
            <Icon name="mdi:email-fast-outline" size="18" />
            <span>Contact Me</span>
          </a>

          <NuxtLink
            to="/project"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface border border-border-subtle text-ink font-medium text-sm hover:border-emerald-signal/60 hover:bg-surface-elevated transition-all"
          >
            <span>Explore Projects</span>
            <Icon name="mdi:arrow-right" size="18" class="text-emerald-signal" />
          </NuxtLink>
        </div>
      </div>

      <!-- Right: Glassmorphic 3D Tilt Developer Card -->
      <div class="lg:col-span-5 hero-card">
        <div class="hero-float">
          <div
            ref="cardRef"
            @mousemove="onCardMove"
            @mouseleave="onCardLeave"
            class="relative rounded-2xl bg-surface/90 border border-border-subtle p-6 shadow-2xl overflow-hidden group hover:border-emerald-signal/40 transition-colors will-change-transform"
          >
          <div
            ref="glowRef"
            class="pointer-events-none absolute top-0 left-0 w-48 h-48 rounded-full bg-emerald-signal/15 blur-3xl opacity-60 group-hover:opacity-100 group-hover:bg-cyan-glow/20 transition-opacity"
          ></div>

          <div class="relative z-10 flex items-center gap-4">
            <div class="relative w-20 h-20 shrink-0">
              <div class="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-signal via-cyan-glow to-violet-glow p-[2px] animate-spin [animation-duration:8s]">
                <div class="w-full h-full rounded-full bg-surface"></div>
              </div>
              <NuxtImg
                src="/about.webp"
                alt="Sugeng.cpp avatar"
                class="relative z-10 w-full h-full rounded-full object-cover p-1"
              />
            </div>

            <div>
              <h2 class="text-lg font-bold text-ink font-mono">Sugeng.cpp</h2>
              <p class="text-sm text-ink-muted">AI & Software Developer</p>
              <div class="mt-2 flex flex-wrap gap-1.5">
                <span class="px-2 py-0.5 text-[11px] font-mono rounded-md bg-emerald-signal/10 text-emerald-signal border border-emerald-signal/20">
                  Computer Vision
                </span>
                <span class="px-2 py-0.5 text-[11px] font-mono rounded-md bg-cyan-glow/10 text-cyan-glow border border-cyan-glow/20">
                  Full-Stack
                </span>
              </div>
            </div>
          </div>

          <div class="relative z-10 mt-6 pt-5 border-t border-border-subtle space-y-2.5 font-mono text-xs">
            <div class="flex items-center justify-between text-ink-muted">
              <span class="text-ink-dim">backend</span>
              <span class="text-ink">Go · gRPC · Kubernetes</span>
            </div>
            <div class="flex items-center justify-between text-ink-muted">
              <span class="text-ink-dim">research</span>
              <span class="text-ink">Computer Vision · PyTorch</span>
            </div>
            <div class="flex items-center justify-between text-ink-muted">
              <span class="text-ink-dim">education</span>
              <span class="text-emerald-signal">UNESA · Computer Science</span>
            </div>
          </div>

          <div class="relative z-10 mt-4 flex items-center justify-between text-xs font-mono text-ink-dim px-1">
            <span>Surabaya, ID</span>
            <a href="#about" class="text-ink-muted hover:text-emerald-signal inline-flex items-center gap-1 transition-colors">
              <span>Scroll down</span>
              <Icon name="mdi:arrow-down" size="14" class="animate-bounce" />
            </a>
          </div>
        </div>
        </div>
      </div>
    </div>
  </section>
</template>
