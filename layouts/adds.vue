<template>
  <div class="flex flex-col min-h-screen">
    <AddsHeader />
    <main class="flex-grow w-full bg-[#f2f2f2]">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
