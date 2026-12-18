<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

const expRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

const experiences = [
  {
    role: 'Backend Engineer Intern',
    company: 'Superbank',
    period: 'January 2025 — July 2025',
    type: 'Internship',
    highlight: true,
    tags: ['Go', 'gRPC', 'Kubernetes', 'CI/CD', 'Microservices'],
    points: [
      'Designed, developed, and maintained microservices for core products using Go (Golang), gRPC, and Kubernetes.',
      'Shipped features end to end through CI/CD pipelines in an agile, cross-functional team.',
      'Built practical experience in scalable, reliable system architecture and service monitoring.',
    ],
  },
  {
    role: 'Lab Assistant — Software Development Lab',
    company: 'State University of Surabaya',
    period: 'November 2022 — December 2025',
    type: 'Academic',
    highlight: false,
    tags: ['Web App', 'Data Structures', 'Algorithms', 'Mentorship'],
    points: [
      'Designed and developed a web application for managing operations within the software development laboratory.',
      'Led practicum sessions for Introduction to Programming and Data Structures courses, mentoring students on algorithms and data organization.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Cagliostro Research Lab',
    period: 'November 2023 — March 2024',
    type: 'Part-time / Contract',
    highlight: false,
    tags: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS'],
    points: [
      'Spearheaded development of a SaaS platform for Animagine 3.0, focusing on scalable and efficient user-facing solutions.',
      'Built a responsive and interactive WebApp using TypeScript, Next.js, React, and Tailwind CSS.',
    ],
  },
];

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);

  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: expRef.value,
        start: 'top 80%',
        once: true,
      },
    });

    tl.from('.exp-line', {
      scaleY: 0,
      transformOrigin: 'top center',
      duration: 0.8,
      ease: 'power2.out',
      clearProps: 'transform',
    }).from(
      '.exp-card',
      {
        x: -24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
      '-=0.55'
    );
  }, expRef.value || undefined);
});

onBeforeUnmount(() => {
  ctx?.revert();
});
</script>

<template>
  <section ref="expRef" id="exp" class="w-full max-w-6xl mx-auto px-6 py-12">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
      <div>
        <p class="text-xs font-mono uppercase tracking-widest text-violet-glow">03 // Experience</p>
        <h2 class="text-2xl sm:text-3xl font-bold text-ink mt-1">Where I've worked</h2>
      </div>
      <NuxtLink
        to="/project"
        class="inline-flex items-center gap-1.5 text-sm font-mono text-emerald-signal hover:underline"
      >
        <span>Explore projects</span>
        <Icon name="mdi:arrow-right" size="16" />
      </NuxtLink>
    </div>

    <div class="relative pl-6 sm:pl-8 space-y-6">
      <div class="exp-line absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-signal via-cyan-glow/60 to-border-subtle"></div>

      <div
        v-for="exp in experiences"
        :key="`${exp.company}-${exp.role}`"
        class="exp-card relative group rounded-2xl bg-surface border border-border-subtle p-6 hover:border-emerald-signal/50 transition-all"
      >
        <!-- Timeline Dot -->
        <span
          class="absolute -left-[31px] sm:-left-[39px] top-7 h-3.5 w-3.5 rounded-full border-2 border-obsidian transition-colors"
          :class="
            exp.highlight
              ? 'bg-emerald-signal shadow-[0_0_12px_rgba(16,185,129,0.6)]'
              : 'bg-surface-elevated border-border-subtle group-hover:bg-cyan-glow'
          "
        ></span>

        <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <h3 class="text-lg sm:text-xl font-bold text-ink group-hover:text-emerald-signal transition-colors">
                {{ exp.role }}
              </h3>
              <span
                class="px-2 py-0.5 text-[11px] font-mono rounded-md border"
                :class="
                  exp.highlight
                    ? 'bg-emerald-signal/10 text-emerald-signal border-emerald-signal/25'
                    : 'bg-surface-elevated text-ink-muted border-border-subtle'
                "
              >
                {{ exp.type }}
              </span>
            </div>
            <p class="text-sm font-mono text-cyan-glow mt-1">{{ exp.company }}</p>
          </div>

          <span class="text-xs font-mono text-ink-dim shrink-0 md:pt-1">
            {{ exp.period }}
          </span>
        </div>

        <ul class="space-y-2 text-sm text-ink-muted leading-relaxed">
          <li v-for="point in exp.points" :key="point" class="flex items-start gap-2.5">
            <span class="text-emerald-signal mt-1.5 text-[10px]">▸</span>
            <span>{{ point }}</span>
          </li>
        </ul>

        <div class="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border-subtle/60">
          <span
            v-for="tag in exp.tags"
            :key="tag"
            class="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-surface-elevated text-ink-muted border border-border-subtle"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
