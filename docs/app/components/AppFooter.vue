<template>
  <footer class="border-t border-perfect-white/10 bg-blue-graphite text-perfect-white dark:bg-corbeau">
    <div class="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-center font-mono text-sm sm:flex-row sm:text-left">
      <div>
        <p class="text-base leading-tight text-perfect-white">Paul Melero</p>
        <p class="text-xs leading-tight text-perfect-white/80">human | engineer</p>
      </div>
      <nav class="flex flex-wrap items-center justify-center gap-5" aria-label="Footer">
        <a
          class="text-perfect-white no-underline hover:underline hover:decoration-often-orange dark:text-often-orange"
          href="https://graficos.net"
        >
          graficos.net
        </a>
        <a
          class="text-perfect-white no-underline hover:underline hover:decoration-often-orange dark:text-often-orange"
          href="https://github.com/graficos/nuxt-comments"
        >
          GitHub
        </a>
        <NuxtLink
          class="text-perfect-white no-underline hover:underline hover:decoration-often-orange dark:text-often-orange"
          to="/docs"
        >
          Docs
        </NuxtLink>
      </nav>
    </div>
  </footer>
</template>
