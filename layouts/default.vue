<template>
  <div class="flex flex-col min-h-screen">
    <AppHeader />
    <main class="flex-grow h-auto">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
