<template>
  <header :class="{ 'translate-y-0': isHeaderVisible, '-translate-y-full': !isHeaderVisible }"
    class="transition-transform duration-300 fixed top-0 w-full z-[1000]">
    <Menubar :model="items" class="" :pt="{
      root: { class: 'h-[50px] md:h-[64px] lg:h-[75px] flex flex-row items-center justify-between sandeep p-4 px-6 md:px-6 lg:px-18 xl:px-24 rounded-none border-none' },
      menu: { class: 'pt-0 gap-2 md:gap-x-4 md:justify-end md:w-[80%]' },
      action: { class: 'p-2' },
      content: { class: 'hover:bg-[#f9fafb] text-black' }
    }">
      <template #start>
        <NuxtLink to="https://explorezap.com/" aria-label="logo of explore zap">
          <img src="/images/alternateLogo.svg" sizes="64px md:80px" class="m-auto" alt="logo" format="webp" />
        </NuxtLink>
      </template>
      <template #item="{ item, props, hasSubmenu, root }">
        <NuxtLink :to="item.action" v-ripple class="group flex items-center font-bold" v-bind="props.action">
          <span :class="item.icon" class="group-hover:text-[#0156f7] text-sm font-bold" />
          <span class="group-hover:text-[#0156f7] ml-1 text-sm">{{ item.label }}</span>
          <Button v-if="item.loginLabel === 'Login'" :pt="{ label: { class: 'text-xs' }, icon: { class: 'text-xs' } }"
            class="group-hover:text-[#10182b] text-white bg-[#0156f7] hover:!bg-[#0156f7] hover:shadow-lg rounded-3xl text-sm md:text-base"
            :label="item.loginLabel" icon="pi pi-user" />
        </NuxtLink>
      </template>
    </Menubar>

  </header>
</template>

<script setup lang="ts">

const items = ref([
  {
    label: 'Home',
    icon: 'pi pi-home',
    action: 'https://explorezap.com/'
  },
  {
    label: 'View Bookings',
    icon: 'pi pi-ticket',
    action: 'https://explorezap.com/my-booking.php'
  },
  {
    label: 'Visa',
    icon: 'pi pi-send',
    action: 'https://visa.explorezap.com/'
  },
  {
    label: 'Web Check-in',
    icon: 'pi pi-check-square',
    action: 'https://explorezap.com/web-check-in.php'
  },
  {
    label: 'Contact Us',
    icon: 'pi pi-envelope',
    action: 'https://explorezap.com/contact-us.php'
  },
  {
    loginLabel: 'Login',
    action: 'https://explorezap.com/my-account.php'
  },
]);

// header scroller up and down
const isHeaderVisible = ref(true);
const lastScrollTop = ref(0);

const handleScroll = () => {
  const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (currentScrollTop > lastScrollTop.value + 5) {
    isHeaderVisible.value = false; // Hide header when scrolling down
  } else if (lastScrollTop.value > currentScrollTop + 1) {
    isHeaderVisible.value = true; // Show header when scrolling up
  }

  lastScrollTop.value = currentScrollTop <= 0 ? 0 : currentScrollTop; // For Mobile or negative scrolling
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>
