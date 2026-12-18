<script lang="ts" setup>
const { slug } = useRoute().params;
</script>

<template>
  <article class="w-full max-w-3xl mx-auto px-6 pt-10 pb-20 min-h-dvh">
    <NuxtLink
      to="/blog"
      class="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted hover:text-emerald-signal transition-colors mb-8"
    >
      <Icon name="mdi:arrow-left" size="16" />
      <span>Back to all articles</span>
    </NuxtLink>

    <ContentDoc :path="`/blog/${slug}`" v-slot="{ doc }">
      <header class="mb-8">
        <p class="text-xs font-mono text-emerald-signal mb-2">{{ doc.date }}</p>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-ink leading-tight font-mono">
          {{ doc.title }}
        </h1>
      </header>

      <div v-if="doc.thumb" class="rounded-2xl overflow-hidden border border-border-subtle mb-10 bg-surface">
        <NuxtImg
          :src="doc.thumb"
          :placeholder="[128, 128, 10, 5]"
          :alt="doc.title"
          width="800"
          height="450"
          class="w-full max-h-[420px] object-cover"
        />
      </div>

      <div class="rounded-2xl bg-surface/60 border border-border-subtle p-6 sm:p-8 text-ink-muted leading-relaxed">
        <ContentRenderer :value="doc" class="space-y-4 text-justify" />
      </div>
    </ContentDoc>
  </article>
</template>
