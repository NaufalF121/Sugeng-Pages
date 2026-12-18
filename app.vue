<style>
  ::-webkit-scrollbar {
    display: none;
  }
  body::-webkit-scrollbar {
    display: none;
  }
  body {
    -ms-overflow-style: none;
    scrollbar-width: none;
    overflow-x: hidden;
    overflow-y: auto;
    background-color: #09090B;
    color: #FAFAFA;
  }
</style>

<template>
  <Head>
    <Title>Naufal Farras Pratama — Sugeng.cpp</Title>
    <Meta name="description" content="Portfolio of Naufal Farras Pratama (Sugeng.cpp) — Computer Science student focusing on AI, Computer Vision, and Software Engineering." />
    <Link rel="preconnect" href="https://fonts.googleapis.com" />
    <Link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
    <Link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
    />
  </Head>

  <div class="relative min-h-screen w-full flex flex-col bg-obsidian text-ink font-sans selection:bg-emerald-signal/30 selection:text-ink overflow-x-hidden">
    <!-- Ambient background glow & subtle dot grid -->
    <div class="pointer-events-none fixed inset-0 bg-dot-grid opacity-60 z-0"></div>
    <div class="pointer-events-none fixed -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-emerald-signal/10 blur-[120px] z-0"></div>
    <div class="pointer-events-none fixed top-1/3 -right-40 w-[450px] h-[450px] rounded-full bg-cyan-glow/10 blur-[120px] z-0"></div>

    <Header />
    <main class="relative z-10 flex-1 w-full">
      <NuxtPage :page-key="route => route.fullPath" />
    </main>
    <Footer />
  </div>
</template>
