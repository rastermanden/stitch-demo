<template>
  <nav class="fixed top-0 w-full z-50 bg-parchment/80 backdrop-blur-md border-b border-terracotta/10 flex justify-between items-center px-8 py-4">
    <div class="flex items-center gap-12">
      <RouterLink to="/" class="font-headline text-xl text-terracotta tracking-wide">
        Terra Ceramics
      </RouterLink>
      <div class="hidden md:flex gap-8">
        <RouterLink
          to="/shop"
          class="font-body text-sm text-stone-700 hover:text-terracotta transition-colors duration-300"
          active-class="text-terracotta border-b-2 border-terracotta pb-1 font-semibold"
        >Shop</RouterLink>
        <RouterLink
          to="/artist"
          class="font-body text-sm text-stone-700 hover:text-terracotta transition-colors duration-300"
          active-class="text-terracotta border-b-2 border-terracotta pb-1 font-semibold"
        >Artist</RouterLink>
        <RouterLink
          to="/about"
          class="font-body text-sm text-stone-700 hover:text-terracotta transition-colors duration-300"
          active-class="text-terracotta border-b-2 border-terracotta pb-1 font-semibold"
        >Story</RouterLink>
        <RouterLink
          to="/workshop"
        <RouterLink
          to="/materials"
          class="font-body text-sm text-stone-700 hover:text-terracotta transition-colors duration-300"
          active-class="text-terracotta border-b-2 border-terracotta pb-1 font-semibold"
        >Materials</RouterLink>
          active-class="text-terracotta border-b-2 border-terracotta pb-1 font-semibold"
        >Workshop</RouterLink>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <button class="text-stone-700 hover:text-terracotta transition-colors duration-300">
        <span class="material-symbols-outlined text-[22px]">search</span>
      </button>
      <RouterLink to="/cart" class="relative text-stone-700 hover:text-terracotta transition-colors duration-300">
        <span class="material-symbols-outlined text-[22px]">shopping_cart</span>
        <span
          v-if="cartStore.itemCount > 0"
          class="absolute -top-2 -right-2 bg-terracotta text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-body"
        >{{ cartStore.itemCount }}</span>
      </RouterLink>
      <button
        class="md:hidden text-stone-700 hover:text-terracotta transition-colors duration-300"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <span class="material-symbols-outlined">{{ mobileMenuOpen ? 'close' : 'menu' }}</span>
      </button>
    </div>
  </nav>

  <!-- Mobile Menu -->
  <div
    v-if="mobileMenuOpen"
    class="fixed top-[65px] left-0 w-full z-40 md:hidden bg-parchment/95 backdrop-blur-md border-t border-terracotta/10 px-8 py-6 flex flex-col gap-6"
  >
    <RouterLink
      to="/shop"
      class="font-body text-sm text-stone-700 tracking-widest uppercase hover:text-terracotta transition-colors duration-300"
      active-class="text-terracotta font-semibold"
      @click="mobileMenuOpen = false"
    >Shop</RouterLink>
    <RouterLink
      to="/artist"
      class="font-body text-sm text-stone-700 tracking-widest uppercase hover:text-terracotta transition-colors duration-300"
      active-class="text-terracotta font-semibold"
      @click="mobileMenuOpen = false"
    >Artist</RouterLink>
    <RouterLink
      to="/about"
      class="font-body text-sm text-stone-700 tracking-widest uppercase hover:text-terracotta transition-colors duration-300"
      active-class="text-terracotta font-semibold"
      @click="mobileMenuOpen = false"
    >Story</RouterLink>
    <RouterLink
      to="/workshop"
      class="font-body text-sm text-stone-700 tracking-widest uppercase hover:text-terracotta transition-colors duration-300"
      active-class="text-terracotta font-semibold"
      @click="mobileMenuOpen = false"
    >Workshop</RouterLink>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const mobileMenuOpen = ref(false)
</script>
