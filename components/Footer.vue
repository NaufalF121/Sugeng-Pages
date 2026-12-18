<template>
  <footer class="relative z-10 w-full border-t border-border-subtle bg-obsidian/80 backdrop-blur-md mt-20">
    <div class="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-2 text-sm font-mono text-ink-dim">
        <span class="text-emerald-signal">●</span>
        <span>© 2026 Naufal Farras Pratama</span>
      </div>

      <div class="flex items-center gap-4 text-ink-muted">
        <NuxtLink
          to="https://github.com/NaufalF121"
          target="_blank"
          aria-label="GitHub"
          class="hover:text-ink transition-colors"
        >
          <Icon name="mdi:github" size="20" />
        </NuxtLink>
        <NuxtLink
          to="https://www.linkedin.com/in/naufal-farras-pratama-7467691b7/"
          target="_blank"
          aria-label="LinkedIn"
          class="hover:text-cyan-glow transition-colors"
        >
          <Icon name="mdi:linkedin" size="20" />
        </NuxtLink>
        <a
          href="mailto:naufalfarras.dev@gmail.com"
          aria-label="Email"
          class="hover:text-emerald-signal transition-colors"
        >
          <Icon name="mdi:email-outline" size="20" />
        </a>
      </div>
    </div>
  </footer>
</template>
