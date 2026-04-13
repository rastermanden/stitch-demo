<template>
  <!-- TopNavBar -->
  <nav class="fixed top-0 w-full z-50 bg-[#FAF7F2]/80 dark:bg-stone-950/80 backdrop-blur-md border-b border-[#C4622D]/10">
    <div class="flex justify-between items-center px-8 py-6 max-w-screen-2xl mx-auto">
      <div class="text-2xl font-bold tracking-[0.2em] text-[#C4622D] dark:text-[#E8A87C] uppercase font-headline">
        Terra
      </div>
      <div class="hidden md:flex items-center gap-10">
        <RouterLink
          to="/shop"
          class="text-[#C4622D] border-b-2 border-[#C4622D] pb-1 font-semibold tracking-widest uppercase text-sm"
        >Shop</RouterLink>
        <a class="text-stone-600 dark:text-stone-400 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" href="#">Artists</a>
        <RouterLink
          to="/about"
          class="text-stone-600 dark:text-stone-400 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm"
        >Story</RouterLink>
        <a class="text-stone-600 dark:text-stone-400 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" href="#">Workshop</a>
      </div>
      <div class="flex items-center gap-6">
        <button class="text-stone-600 dark:text-stone-400 hover:opacity-80 transition-opacity duration-300 active:scale-95 duration-150">
          <span class="material-symbols-outlined" data-icon="search">search</span>
        </button>
        <button class="relative text-stone-600 dark:text-stone-400 hover:opacity-80 transition-opacity duration-300 active:scale-95 duration-150">
          <span class="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
          <span
            v-if="cartStore.itemCount > 0"
            class="absolute -top-1.5 -right-1.5 bg-[#C4622D] text-white text-[10px] font-bold leading-none rounded-full w-4 h-4 flex items-center justify-center"
          >{{ cartStore.itemCount }}</span>
        </button>
        <!-- Mobile menu toggle -->
        <button
          class="md:hidden text-stone-600 dark:text-stone-400 hover:opacity-80 transition-opacity"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span class="material-symbols-outlined">{{ mobileMenuOpen ? 'close' : 'menu' }}</span>
        </button>
      </div>
    </div>
    <!-- Mobile menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#C4622D]/10 px-8 py-6 flex flex-col gap-6">
      <RouterLink to="/shop" class="text-[#C4622D] font-semibold tracking-widest uppercase text-sm" @click="mobileMenuOpen = false">Shop</RouterLink>
      <a class="text-stone-600 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" href="#">Artists</a>
      <RouterLink to="/about" class="text-stone-600 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" @click="mobileMenuOpen = false">Story</RouterLink>
      <a class="text-stone-600 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" href="#">Workshop</a>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#C4622D] to-[#E8A87C]">
    <div class="absolute inset-0 grain-texture opacity-20 pointer-events-none"></div>
    <div class="max-w-screen-2xl mx-auto px-8 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center pt-24 pb-12">
      <!-- Content Left -->
      <div class="md:col-span-7 z-10">
        <span class="inline-block bg-[#E8A87C] text-[#C4622D] px-6 py-2 rounded-full font-semibold tracking-wider text-sm mb-8 animate-fade-in shadow-xl">
          New Spring Collection →
        </span>
        <h1 class="font-headline text-6xl md:text-8xl text-white leading-tight tracking-widest mb-8">
          Handcrafted.<br/>Fired.<br/>Yours.
        </h1>
        <p class="font-body text-xl text-white/90 max-w-lg mb-10 leading-[1.8] antialiased">
          Each piece is a unique expression, shaped by hand and fired in my studio. No two alike.
        </p>
        <div class="flex flex-wrap gap-6">
          <RouterLink
            to="/shop"
            class="bg-[#2D6B5E] text-white px-10 py-5 rounded-none font-bold tracking-widest uppercase hover:opacity-90 transition-all active:scale-95"
          >
            Shop Collection
          </RouterLink>
          <RouterLink
            to="/about"
            class="border-2 border-white text-white px-10 py-5 rounded-none font-bold tracking-widest uppercase hover:bg-white/10 transition-all active:scale-95"
          >
            My Story
          </RouterLink>
        </div>
      </div>
      <!-- Image Right -->
      <div class="md:col-span-5 h-[614px] md:h-[870px] relative">
        <div class="w-full h-full bg-stone-200 shadow-[20px_20px_60px_rgba(196,98,45,0.4)] overflow-hidden">
          <img
            alt="Handmade ceramic vase"
            class="w-full h-full object-cover"
            data-alt="Close-up of a dramatic tall ceramic vase with textured earthy glaze and organic silhouette against a warm minimalist background"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDViEnHRBgpfGsbuGn4cjrTcmKhLFHinCdZykdITqKmQpMVmpqTFqf08NA6nvckDQnK1LrLV2eidkBdMnSUh-4U3eHwtJddkvzgDnpODx916MWO76ZTro3IOuwakwh2oQCS20l-_WcB-NtmHBhbAyD_X84PEj-e8ygFvmyt62fukQ1aEj65yALdpwTA89B8BudnR0cAYCEkNPUbuo1_iQgIQm1hsM6HqneJanZr8dCRD-oRMe3YDEu4SQF999PIlmtc8cnedLKDaUU"
          />
        </div>
        <!-- Subtle geometric accent -->
        <div class="absolute -bottom-8 -left-8 w-32 h-32 bg-[#2D6B5E]/20 backdrop-blur-sm -z-10"></div>
      </div>
    </div>
  </section>

  <!-- Featured Section -->
  <section class="py-32 px-8 max-w-screen-2xl mx-auto bg-[#FAF7F2]">
    <div class="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
      <div class="max-w-2xl">
        <h2 class="font-headline text-5xl text-[#C4622D] tracking-widest uppercase mb-6">Curated Essentials</h2>
        <div class="w-24 h-1 bg-[#C4622D] mb-6"></div>
        <p class="font-body text-lg text-stone-600 leading-relaxed">
          Designed for the intentional home. Our spring drop explores the relationship between raw silt and refined form.
        </p>
      </div>
      <RouterLink
        to="/shop"
        class="text-[#C4622D] font-bold tracking-widest uppercase border-b-2 border-[#C4622D] pb-1 hover:opacity-70 transition-opacity"
      >
        View All Pieces
      </RouterLink>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
      <!-- Card 1 -->
      <div class="stagger-1 group">
        <div class="relative mb-8 shadow-[15px_15px_30px_rgba(196,98,45,0.15)] overflow-hidden bg-stone-100 transition-transform duration-500 group-hover:-translate-y-2">
          <img
            alt="Silt Bowl"
            class="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
            data-alt="Handcrafted minimalist ceramic bowl with organic uneven edges and sandy texture on a clean surface"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG1uCES1JrWg6mX0KvqmpXu5HIEgUyemrN1Y13wBUpQEQxbGTtAQ9MFyygGR51FUHd_wyYftVx9PC1tI3NbZVywg0CKKGb8kH-JYWfmIAQe_VqAYnjVs7iG0r6dhXUGf2zqVqTZx3N5ixnxy88OlEn2y7mLfcgrIlLy4PizH0aPaH7WYyefkdbMPUvGmll0iMX_xhYmOnH-7oF_linyGjX_FnJeKCfDTb9CcAXIcTniF2fXyVOEKK-4lX3LtTs-NAkXaWSaGl1Qkg"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        </div>
        <div class="flex justify-between items-start mb-4">
          <h3 class="font-headline text-3xl text-stone-900 tracking-wide">The Silt Bowl</h3>
          <span class="font-body text-xl text-[#C4622D] font-semibold">$84.00</span>
        </div>
        <button class="w-full bg-[#2D6B5E] text-white py-4 font-bold tracking-widest uppercase hover:bg-[#1f4a41] transition-colors active:scale-95">
          Add to Cart
        </button>
      </div>
      <!-- Card 2 -->
      <div class="stagger-2 group">
        <div class="relative mb-8 shadow-[15px_15px_30px_rgba(196,98,45,0.15)] overflow-hidden bg-stone-100 transition-transform duration-500 group-hover:-translate-y-2">
          <img
            alt="Dusk Pitcher"
            class="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
            data-alt="Modern ceramic pitcher with a deep terracotta glaze and elegant handle in soft natural morning light"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPSWNxuOOEePTW2YJM-XMMGxX54Nf81RlkFHokx145KnczgCjxrqY-moU9Oe6pgj9LpYv7a_j_hCSNou-_y2I6OSz0Zi314g-vfVlBGZy0bS29K5KjD5dZBhQBQDihQTCmn70HKFhsXi6S7pFwqQ2m9P3SdqEQfePPMj1k3u4bHnnLr42o7ru9VvACDpea0q-XQa56VbPiEW6TzGdFJBjEItIC2-tLd6iyneD44-cpT7v9s6nYJ7RmN8vw0ChX153S4rgTNzwchGI"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        </div>
        <div class="flex justify-between items-start mb-4">
          <h3 class="font-headline text-3xl text-stone-900 tracking-wide">Dusk Pitcher</h3>
          <span class="font-body text-xl text-[#C4622D] font-semibold">$120.00</span>
        </div>
        <button class="w-full bg-[#2D6B5E] text-white py-4 font-bold tracking-widest uppercase hover:bg-[#1f4a41] transition-colors active:scale-95">
          Add to Cart
        </button>
      </div>
      <!-- Card 3 -->
      <div class="stagger-3 group">
        <div class="relative mb-8 shadow-[15px_15px_30px_rgba(196,98,45,0.15)] overflow-hidden bg-stone-100 transition-transform duration-500 group-hover:-translate-y-2">
          <img
            alt="Ash Mug"
            class="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
            data-alt="Single artisan ceramic coffee mug with speckled gray glaze sitting on a rustic wooden table"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTHRN4qjnqLZIfcO0qavVHOhK3Phtpnw4dZeowULd9C-BetEBCQBADyeVocIixr1U0qszMm9kK9mCX0VDG5lM5dir_JYE7-gm-9u0nyIYjyVSrqERSYFyFZNzGelPvlmnGlXwtqJZ9Eq4tkV3FAGs-E1Mqpkr0NN7aoVYSGJ7KmVDffsArwSaxRGEgzQR8bpUQA5ntL_GAqyn48aXLF5z60xWefcfZvYZzhJ352yMtFZUSBKkQRGw53vBc2DsiAqjssuLGdt9lnj8"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        </div>
        <div class="flex justify-between items-start mb-4">
          <h3 class="font-headline text-3xl text-stone-900 tracking-wide">Ash Mug</h3>
          <span class="font-body text-xl text-[#C4622D] font-semibold">$42.00</span>
        </div>
        <button class="w-full bg-[#2D6B5E] text-white py-4 font-bold tracking-widest uppercase hover:bg-[#1f4a41] transition-colors active:scale-95">
          Add to Cart
        </button>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="w-full py-12 border-t border-[#C4622D]/20 bg-[#FAF7F2] dark:bg-stone-950">
    <div class="flex flex-col md:flex-row justify-between items-center px-8 max-w-screen-2xl mx-auto gap-8">
      <div class="text-lg font-bold text-[#C4622D] font-headline tracking-widest uppercase">
        Terra
      </div>
      <div class="flex gap-8">
        <a class="text-stone-500 dark:text-stone-400 hover:text-[#2D6B5E] transition-colors font-serif text-sm tracking-wide" href="#">Privacy</a>
        <a class="text-stone-500 dark:text-stone-400 hover:text-[#2D6B5E] transition-colors font-serif text-sm tracking-wide" href="#">Terms</a>
        <a class="text-stone-500 dark:text-stone-400 hover:text-[#2D6B5E] transition-colors font-serif text-sm tracking-wide" href="#">Shipping</a>
        <a class="text-stone-500 dark:text-stone-400 hover:text-[#2D6B5E] transition-colors font-serif text-sm tracking-wide" href="#">Contact</a>
      </div>
      <div class="font-serif text-sm tracking-wide text-stone-500 dark:text-stone-400">
        © 2024 Terra Ceramics. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const mobileMenuOpen = ref(false)
</script>

<style scoped>
.grain-texture {
  background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuAHAevK7zHGFkLMlvbDQ6yFun0IREKw8ws8TtfQ-LsO1sEWu0mazOLLIe3qWiSAeTue7q7wDROsgGM2CHzrN0r2rFALG8JpoiYv-jTqnKMXsVhy20Il21nkw0uEZqB8_xN2Ep6Ycxr3JSVMyQTvgZGoCCz6FSWekPLLYVKcG3X9JQCJb6d7HAe1saKHzm9Ve2fAc8czaQDGXgmoxG1wOxB8Mr6ruBGcs_sCPbBlaQwqkYY3dOMA3LymWHIue9CKnFSDoQ-1e_VhYao);
  mix-blend-mode: multiply;
}

.stagger-1 {
  margin-top: 0;
}

.stagger-2 {
  margin-top: 4rem;
}

.stagger-3 {
  margin-top: 2rem;
}
</style>
