<template>
  <section class="w-full max-w-5xl mx-auto px-6 pt-12 pb-20 min-h-[80vh]">
    <div class="mb-10">
      <p class="text-xs font-mono uppercase tracking-widest text-cyan-glow">Writing</p>
      <h1 class="text-3xl sm:text-4xl font-extrabold text-ink mt-1">Personal Blog</h1>
      <p class="text-sm sm:text-base text-ink-muted mt-2">
        Notes on programming, problem solving, and things I find interesting.
      </p>
    </div>

    <!-- Search Bar -->
    <div class="mb-10">
      <IconField class="w-full rounded-xl bg-surface border border-border-subtle px-4 py-2.5 flex items-center gap-3 focus-within:border-emerald-signal/60 transition-colors">
        <InputIcon icon="pi pi-search" class="text-ink-dim" />
        <InputText
          placeholder="Search articles..."
          class="w-full bg-transparent text-ink placeholder:text-ink-dim focus:outline-none text-sm font-mono"
          v-model="search"
        />
      </IconField>
    </div>

    <!-- Search Results -->
    <div v-if="search != ''" class="space-y-6">
      <p class="text-xs font-mono text-ink-dim">
        Found {{ results.length }} {{ results.length === 1 ? 'result' : 'results' }}
      </p>
      <div v-if="results.length === 0" class="rounded-2xl bg-surface border border-border-subtle p-10 text-center text-ink-muted font-mono text-sm">
        No articles matched "{{ search }}".
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="result in results"
          :key="result.id"
          class="group rounded-2xl bg-surface border border-border-subtle overflow-hidden hover:border-emerald-signal/50 transition-all"
        >
          <ContentDoc :path="result.id" v-slot="{ doc }">
            <NuxtLink :to="`/blog/${doc.slug}`" class="flex flex-col h-full">
              <div class="h-48 w-full overflow-hidden bg-surface-elevated">
                <NuxtImg :src="doc.thumb" :alt="doc.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p class="text-xs font-mono text-ink-dim mb-1.5">{{ doc.date }}</p>
                  <h2 class="text-lg font-bold text-ink group-hover:text-emerald-signal transition-colors line-clamp-2">{{ doc.title }}</h2>
                  <p class="text-sm text-ink-muted line-clamp-3 mt-2">{{ doc.description }}</p>
                </div>
                <span class="inline-flex items-center gap-1 text-xs font-mono text-emerald-signal mt-2">
                  <span>Read article</span>
                  <Icon name="mdi:arrow-right" size="14" />
                </span>
              </div>
            </NuxtLink>
          </ContentDoc>
        </div>
      </div>
    </div>

    <!-- All Blog Posts -->
    <ContentList path="/blog" v-slot="{ list }" v-else>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NuxtLink
          v-for="blog in list"
          :key="blog._path"
          :to="`/blog/${blog.slug}`"
          class="group rounded-2xl bg-surface border border-border-subtle overflow-hidden flex flex-col hover:border-emerald-signal/50 transition-all hover:-translate-y-1"
        >
          <div class="h-48 w-full overflow-hidden bg-surface-elevated">
            <NuxtImg :src="blog.thumb" :alt="blog.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          </div>
          <div class="p-5 flex-1 flex flex-col justify-between gap-3">
            <div>
              <p class="text-xs font-mono text-ink-dim mb-1.5">{{ blog.date }}</p>
              <h2 class="text-lg font-bold text-ink group-hover:text-emerald-signal transition-colors line-clamp-2">
                {{ blog.title }}
              </h2>
              <p class="text-sm text-ink-muted line-clamp-3 mt-2 leading-relaxed">
                {{ blog.description }}
              </p>
            </div>
            <span class="inline-flex items-center gap-1 text-xs font-mono text-emerald-signal mt-2">
              <span>Read article</span>
              <Icon name="mdi:arrow-right" size="14" />
            </span>
          </div>
        </NuxtLink>
      </div>
    </ContentList>
  </section>
</template>

<script lang="ts" setup>
import "primeicons/primeicons.css";
import IconField from "primevue/iconfield";
import InputIcon from "primevue/inputicon";
import InputText from "primevue/inputtext";

const search = ref('');
const results = await searchContent(search);
</script>
