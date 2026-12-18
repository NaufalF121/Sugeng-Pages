<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

type ProjectCategory = 'All' | 'AI & Vision' | 'Web App';
const categories: ProjectCategory[] = ['All', 'AI & Vision', 'Web App'];
const activeCategory = ref<ProjectCategory>('All');
const projectsRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

const projects = [
  {
    title: 'Animagine 3.0',
    org: 'Cagliostro Research Lab',
    date: 'March 2024',
    category: 'AI & Vision',
    image: '/project/animagine.png',
    link: 'https://animagine.vercel.app/',
    metric: 'Stable Diffusion',
    tags: ['Diffusion Models', 'Data Preprocessing', 'Web'],
    description:
      'Contributed to building the website for Animagine 3.0, a Stable Diffusion model fine-tuned for high-quality anime generation, alongside data preprocessing for model training.',
  },
  {
    title: 'License Plate Vehicle OCR',
    org: 'Self project · Satria Data',
    date: 'June 2022',
    category: 'AI & Vision',
    image: '/project/ocr.png',
    link: 'https://github.com/NaufalF121/satria_data',
    metric: '97% Accuracy',
    tags: ['Python', 'OCR', 'Computer Vision'],
    description:
      'Built with my team for the Satria Data competition to recognize Indonesian vehicle license plates using OCR technology, achieving 97% accuracy.',
  },
  {
    title: 'Digit Recognizer (ResNet)',
    org: 'Self project',
    date: 'December 2023',
    category: 'AI & Vision',
    image: '/project/digit.png',
    link: 'https://github.com/NaufalF121/DigitRecognizerFromScratch',
    metric: '99.01% MNIST',
    tags: ['PyTorch', 'ResNet', 'Flask'],
    description:
      'Implemented a handwritten digit recognizer from scratch using Python and PyTorch with a ResNet architecture trained on 60,000 MNIST images (99.01% test accuracy) and deployed via Flask.',
  },
  {
    title: 'Realtime Face Censor',
    org: 'Self project',
    date: 'November 2023',
    category: 'AI & Vision',
    image: '/project/private.png',
    link: 'https://github.com/NaufalF121/PeminjamanLab',
    metric: 'YOLO + ResNet',
    tags: ['YOLO', 'ResNet', 'Realtime CV'],
    description:
      'Prototype for realtime child-safety protection using YOLO for face detection and ResNet for age-group classification to automatically blur minor faces.',
  },
  {
    title: 'Management Lab WebApp',
    org: 'Self project · Software Eng.',
    date: 'November 2023',
    category: 'Web App',
    image: '/project/lab.png',
    link: 'https://github.com/NaufalF121/PeminjamanLab',
    metric: 'Full-Stack',
    tags: ['React', 'Next.js', 'App Router'],
    description:
      'Campus laboratory scheduling and borrowing management web application built for Software Engineering coursework using React and Next.js App Router.',
  },
];

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All') return projects;
  return projects.filter((p) => p.category === activeCategory.value);
});

const selectCategory = async (cat: ProjectCategory) => {
  activeCategory.value = cat;
  await nextTick();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !projectsRef.value) return;
  const cards = projectsRef.value.querySelectorAll('.project-card');
  gsap.fromTo(
    cards,
    { y: 18, opacity: 0, scale: 0.97 },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.4,
      stagger: 0.06,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    }
  );
};

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ctx = gsap.context(() => {
    gsap.from('.project-card', {
      y: 24,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }, projectsRef.value || undefined);
});

onBeforeUnmount(() => {
  ctx?.revert();
});
</script>

<template>
  <section ref="projectsRef" id="projects" class="w-full max-w-6xl mx-auto px-6 pt-12 pb-20">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
      <div>
        <p class="text-xs font-mono uppercase tracking-widest text-emerald-signal">Portfolio</p>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-ink mt-1">
          See what I've been building
        </h1>
        <p class="text-sm sm:text-base text-ink-muted mt-2 max-w-xl">
          A collection of computer vision experiments, deep learning models, and full-stack web applications.
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="selectCategory(cat)"
          class="px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer"
          :class="
            activeCategory === cat
              ? 'bg-emerald-signal text-obsidian font-semibold shadow-[0_0_16px_rgba(16,185,129,0.25)]'
              : 'bg-surface text-ink-muted border border-border-subtle hover:text-ink hover:border-ink-dim'
          "
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <NuxtLink
        v-for="project in filteredProjects"
        :key="project.title"
        :to="project.link"
        target="_blank"
        class="project-card group rounded-2xl bg-surface border border-border-subtle overflow-hidden flex flex-col hover:border-emerald-signal/50 transition-all hover:-translate-y-1"
      >
        <div class="relative h-56 w-full overflow-hidden bg-surface-elevated">
          <NuxtImg
            :src="project.image"
            :alt="project.title"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent"></div>
          <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-mono bg-obsidian/80 backdrop-blur-md text-emerald-signal border border-emerald-signal/30">
            {{ project.metric }}
          </span>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between gap-4">
          <div>
            <div class="flex items-center justify-between text-xs font-mono text-ink-dim mb-2">
              <span class="text-cyan-glow">{{ project.org }}</span>
              <span>{{ project.date }}</span>
            </div>

            <div class="flex items-center justify-between gap-2">
              <h2 class="text-xl font-bold text-ink group-hover:text-emerald-signal transition-colors">
                {{ project.title }}
              </h2>
              <Icon name="mdi:arrow-top-right" size="18" class="text-ink-dim group-hover:text-emerald-signal shrink-0 transition-colors" />
            </div>

            <p class="text-sm text-ink-muted mt-3 leading-relaxed text-justify">
              {{ project.description }}
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-2">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="px-2.5 py-1 text-[11px] font-mono rounded-md bg-surface-elevated text-ink-muted border border-border-subtle"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>
