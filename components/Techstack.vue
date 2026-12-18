<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';

type Category = 'All' | 'Languages' | 'AI & Data' | 'Frontend' | 'Backend' | 'Tools';

const categories: Category[] = ['All', 'Languages', 'AI & Data', 'Frontend', 'Backend', 'Tools'];
const activeCategory = ref<Category>('All');
const techRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

const stack = [
  { name: 'Go', icon: 'fa6-brands:golang', category: 'Languages' },
  { name: 'Python', icon: 'fa6-brands:python', category: 'Languages' },
  { name: 'TypeScript', icon: 'devicon-plain:typescript', category: 'Languages' },
  { name: 'C++', icon: 'mdi:language-cpp', category: 'Languages' },

  { name: 'PyTorch', icon: 'simple-icons:pytorch', category: 'AI & Data' },
  { name: 'NumPy', icon: 'simple-icons:numpy', category: 'AI & Data' },
  { name: 'Pandas', icon: 'simple-icons:pandas', category: 'AI & Data' },
  { name: 'OpenCV', icon: 'devicon-plain:opencv-wordmark', category: 'AI & Data' },
  { name: 'MongoDB', icon: 'simple-icons:mongodb', category: 'AI & Data' },
  { name: 'PostgreSQL', icon: 'simple-icons:postgresql', category: 'AI & Data' },

  { name: 'React', icon: 'uil:react', category: 'Frontend' },
  { name: 'Tailwind CSS', icon: 'file-icons:tailwind', category: 'Frontend' },
  { name: 'Nuxt', icon: 'simple-icons:nuxtdotjs', category: 'Frontend' },
  { name: 'Next.js', icon: 'teenyicons:nextjs-outline', category: 'Frontend' },

  { name: 'Node.js', icon: 'devicon-plain:nodejs-wordmark', category: 'Backend' },
  { name: 'Flask', icon: 'simple-icons:flask', category: 'Backend' },
  { name: 'Prisma', icon: 'simple-icons:prisma', category: 'Backend' },

  { name: 'GitHub', icon: 'simple-icons:github', category: 'Tools' },
  { name: 'Postman', icon: 'simple-icons:postman', category: 'Tools' },
  { name: 'Docker', icon: 'simple-icons:docker', category: 'Tools' },
  { name: 'Git', icon: 'simple-icons:git', category: 'Tools' },
  { name: 'AWS S3', icon: 'simple-icons:amazons3', category: 'Tools' },
  { name: 'Azure', icon: 'codicon:azure', category: 'Tools' },
];

const filteredStack = computed(() => {
  if (activeCategory.value === 'All') return stack;
  return stack.filter((item) => item.category === activeCategory.value);
});

const selectCategory = async (cat: Category) => {
  activeCategory.value = cat;
  await nextTick();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !techRef.value) return;
  const tiles = techRef.value.querySelectorAll('.tech-tile');
  gsap.fromTo(
    tiles,
    { y: 14, opacity: 0, scale: 0.95 },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.35,
      stagger: 0.03,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    }
  );
};

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);

  ctx = gsap.context(() => {
    gsap.from('.tech-tile', {
      scrollTrigger: {
        trigger: techRef.value,
        start: 'top 80%',
        once: true,
      },
      y: 20,
      opacity: 0,
      scale: 0.94,
      duration: 0.45,
      stagger: { amount: 0.35, from: 'start' },
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });
  }, techRef.value || undefined);
});

onBeforeUnmount(() => {
  ctx?.revert();
});
</script>

<template>
  <section ref="techRef" id="tech" class="w-full max-w-6xl mx-auto px-6 py-12">
    <div class="rounded-2xl bg-surface border border-border-subtle p-6 sm:p-8">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <p class="text-xs font-mono uppercase tracking-widest text-cyan-glow">02 // Arsenal</p>
          <h2 class="text-2xl sm:text-3xl font-bold text-ink mt-1 font-mono">&lt;Techstack /&gt;</h2>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectCategory(cat)"
            class="px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer"
            :class="
              activeCategory === cat
                ? 'bg-emerald-signal text-obsidian font-semibold'
                : 'bg-surface-elevated text-ink-muted border border-border-subtle hover:text-ink hover:border-ink-dim'
            "
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
        <div
          v-for="item in filteredStack"
          :key="item.name"
          class="tech-tile group flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl bg-surface-elevated/70 border border-border-subtle/70 hover:border-emerald-signal/50 hover:bg-surface-elevated transition-all"
        >
          <Icon
            :name="item.icon"
            size="34"
            class="text-ink-muted group-hover:text-emerald-signal group-hover:scale-110 transition-all"
          />
          <span class="text-xs font-mono text-ink-muted group-hover:text-ink transition-colors text-center">
            {{ item.name }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
