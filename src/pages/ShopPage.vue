<template>
  <!-- TopNavBar -->
  <nav class="bg-[#FAF7F2]/90 dark:bg-stone-950/90 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 docked full-width top-0 sticky z-50">
    <div class="flex justify-between items-center w-full px-8 py-6 max-w-7xl mx-auto">
      <RouterLink
        to="/"
        class="text-2xl font-semibold tracking-tighter text-[#C4622D] dark:text-[#E8A87C] font-headline"
      >Terra</RouterLink>
      <div class="hidden md:flex items-center space-x-12 tracking-[0.2em] uppercase font-light font-headline text-sm">
        <RouterLink
          to="/shop"
          class="text-[#C4622D] dark:text-[#E8A87C] border-b-2 border-[#C4622D] pb-1 font-medium"
        >Shop</RouterLink>
        <RouterLink
          to="/about"
          class="text-stone-600 dark:text-stone-400 hover:text-[#C4622D] transition-colors"
        >About</RouterLink>
        <a class="text-stone-600 dark:text-stone-400 hover:text-[#C4622D] transition-colors" href="#">Process</a>
        <a class="text-stone-600 dark:text-stone-400 hover:text-[#C4622D] transition-colors" href="#">Contact</a>
      </div>
      <div class="flex items-center gap-6">
        <button class="material-symbols-outlined text-stone-600 hover:opacity-80 transition-opacity">search</button>
        <RouterLink to="/cart" class="relative">
          <span class="material-symbols-outlined text-stone-600 hover:opacity-80 transition-opacity" data-icon="shopping_cart">shopping_cart</span>
          <span
            v-if="cartStore.itemCount > 0"
            class="absolute -top-2 -right-2 bg-terracotta text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full"
          >{{ cartStore.itemCount }}</span>
        </RouterLink>
        <!-- Mobile menu toggle -->
        <button
          class="md:hidden text-stone-600 dark:text-stone-400 hover:opacity-80 transition-opacity material-symbols-outlined"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >{{ mobileMenuOpen ? 'close' : 'menu' }}</button>
      </div>
    </div>
    <!-- Mobile menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#C4622D]/10 px-8 py-6 flex flex-col gap-6">
      <RouterLink to="/shop" class="text-[#C4622D] font-semibold tracking-widest uppercase text-sm" @click="mobileMenuOpen = false">Shop</RouterLink>
      <RouterLink to="/about" class="text-stone-600 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" @click="mobileMenuOpen = false">About</RouterLink>
      <a class="text-stone-600 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" href="#">Process</a>
      <a class="text-stone-600 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" href="#">Contact</a>
    </div>
  </nav>

  <main class="max-w-7xl mx-auto px-8 pt-20">
    <!-- Header Section -->
    <header class="mb-16 text-center">
      <h1 class="text-5xl md:text-7xl font-headline tracking-[0.15em] text-stone-800 mb-6">The Collection</h1>
      <p class="text-stone-600 text-lg font-light max-w-xl mx-auto">Every piece wheel-thrown and hand-finished in my studio</p>
    </header>

    <!-- Filters -->
    <div class="flex flex-wrap justify-center gap-3 mb-20">
      <button
        v-for="cat in filterCategories"
        :key="cat.slug"
        class="px-8 py-2 rounded-full font-medium transition-all"
        :class="activeCategory === cat.slug
          ? 'bg-terracotta text-white shadow-sm'
          : 'bg-sand/20 text-terracotta border border-sand/30 hover:bg-sand/40'"
        @click="activeCategory = cat.slug"
      >{{ cat.label }}</button>
    </div>

    <!-- Product Grid (Masonry Simulation) -->
    <div class="masonry-grid pb-20">
      <div
        v-for="(product, index) in filteredProducts"
        :key="product.id"
        class="group cursor-pointer flex flex-col h-full"
        :class="cardHeightClass(index)"
      >
        <RouterLink :to="'/product/' + product.id" class="relative overflow-hidden mb-4 h-full bg-stone-100 block">
          <img
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            :src="product.image || cardImages[index % cardImages.length]"
            :alt="product.name"
            :data-alt="product.name"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
          <span
            v-if="product.badge"
            class="absolute top-3 left-3 bg-[#E8A87C]/90 text-[#C4622D] text-xs uppercase tracking-widest px-3 py-1 font-medium"
          >{{ product.badge }}</span>
        </RouterLink>
        <div class="px-2">
          <h3 class="font-headline text-2xl text-stone-800 mb-1">{{ product.name }}</h3>
          <p class="text-stone-500 font-light text-sm mb-3">{{ product.material }}, {{ product.dimensions }}</p>
          <div class="flex justify-between items-center">
            <span class="text-terracotta font-semibold text-lg">${{ product.price.toFixed(2) }}</span>
            <button
              class="bg-moss text-white px-4 py-2 text-xs uppercase tracking-widest font-medium hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-terracotta/10"
              @click.stop="cartStore.addItem(product)"
            >Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- Footer -->
  <footer class="w-full mt-20 bg-[#C4622D] text-[#FAF7F2] shadow-2xl">
    <div class="max-w-7xl mx-auto px-12 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
      <div class="space-y-8">
        <div class="text-2xl font-bold font-headline tracking-widest uppercase">Terra</div>
        <p class="font-light tracking-wider max-w-sm opacity-80 font-body">Handcrafted with intention, each piece tells a story of earth, fire, and the steady hand of the maker.</p>
        <div class="flex gap-6">
          <a class="text-[#FAF7F2]/80 hover:text-white transition-colors uppercase tracking-widest text-xs font-medium" href="#">Instagram</a>
          <a class="text-[#FAF7F2]/80 hover:text-white transition-colors uppercase tracking-widest text-xs font-medium" href="#">Pinterest</a>
          <a class="text-[#FAF7F2]/80 hover:text-white transition-colors uppercase tracking-widest text-xs font-medium" href="#">Newsletter</a>
          <a class="text-[#FAF7F2]/80 hover:text-white transition-colors uppercase tracking-widest text-xs font-medium" href="#">Shipping &amp; Returns</a>
        </div>
        <div class="text-sm font-light opacity-60">© 2024 Terra Ceramics. Handcrafted with intention.</div>
      </div>
      <div class="bg-white/5 p-8 rounded-lg border border-white/10 backdrop-blur-sm">
        <h4 class="font-headline text-3xl mb-4 tracking-wide">Join the kiln list</h4>
        <p class="text-sm font-light mb-6 opacity-80 leading-relaxed">Be the first to know about new collection drops, studio updates, and exclusive workshops.</p>
        <form class="flex flex-col sm:flex-row gap-4" @submit.prevent>
          <input
            class="bg-transparent border border-[#FAF7F2]/30 rounded-none px-4 py-3 flex-grow text-[#FAF7F2] placeholder-[#FAF7F2]/40 focus:ring-1 focus:ring-white outline-none"
            placeholder="Your email address"
            type="email"
          />
          <button class="bg-[#FAF7F2] text-[#C4622D] px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-white transition-all active:scale-95">Subscribe</button>
        </form>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { products } from '@/data/products'

const cartStore = useCartStore()
const mobileMenuOpen = ref(false)
const activeCategory = ref('all')

const filterCategories = [
  { slug: 'all',    label: 'All' },
  { slug: 'vases',  label: 'Vases' },
  { slug: 'bowls',  label: 'Bowls' },
  { slug: 'mugs',   label: 'Mugs' },
  { slug: 'plates', label: 'Plates' },
]

const filteredProducts = computed(() =>
  activeCategory.value === 'all'
    ? products
    : products.filter(p => p.category === activeCategory.value)
)

// Masonry height cycling: tall → medium → short
const heightClasses = ['product-card-tall', 'product-card-medium', 'product-card-short']
function cardHeightClass(index) {
  return heightClasses[index % heightClasses.length]
}

// Fallback images from the original HTML design (cycled per card index)
const cardImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCxGPkZnJWyLsRF9YPsAzRn-WoCIJeJ2Se2XkYZJe_u8wipdl7guTWUuvJsbatf2J4_6voTE2lkmzEX4i7Yb7Bk-9kzh07wVbdN0rdHznzGVKeaqv4L7V7RppwHnJW74KvzwcGsEa8_N7UigigWVLu5suzo_ITU8dy4ZKpxGK8vjuhnQAgIN9GYo-B5A8tkqsGWVtgyz9y7H7Js96Gu5kY5zPBQOGPBRoPSEYTfltm8LqPMdol0eTQ20ok36bDg2VZiqi0FJnyYrrI',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAkvPAm9O2fLG5fLn1ZnrGmPjWpo2aFGHAMkt4XyhoA0ECuW5DyYrMXRbkZXGgczcX6TfivgEk2NsRRW2ih_FbNnZeW6ulwiui5BGP9pyNsivc7ALFM7plPJalbc2lOsvrPG5oxiJxyHuHsjLQ_DNvooTJJ_3nDXZ_Zp0jso7Vz1TVbZzPtqs-CJ5mr3qGrO1InY1XEx8Vr5hF9OTEhIanzP-e1UVm0cIiOVG_vYURywuRY4XZ8cDpqQwQcoeCbw4IcKquWwRdX4d8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAimhnRKJdjJSuue2X9jwzVnWFYp6nysmsY0m7abCaM1oAcJ2ik_rPlwH3-RM4TWxoicWyeDXyKkAWg3LEnXat6WXzp6spf49PyjbVYjQlZfiMg-JgHmsMJS7CMu1yt6cHl6JQIDzpLajXyJtjOLzVfquNGy0s3AZe4Kdg-j9vMmSljuRe1aWXoUUHcwT3vguOqkjtpfdcq7dOr68DscVq6vvVDq_t3DYJxkwTgKLyGPmSCCcESkpWkNzRBrrUJzaxFmILY4jPEiXU',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBWQXACeU-DZjTZT4OlsQ-4MHoARdnM6bsXjOF10Ebxs0j-yraeZ6G2RXbJbV90HKx1qvPL77TdafLhsJU9KrUzDIj9uV0a1mJtZqDpwHClE5SPSUXjxH7zPbskGKeoChL4Ti4kb4-xGIsTNaIhgucbA0VKD7GkmyapkrIutNoceEF5fg4cecoKE7DhR22nxNimQhLV8Y6yX_zt2V3CkC2HL6ZYgJsh-dKoMrgbdLKmlN3SW_2i9dN5dKp42W3okMrBOT8bk-T-6SY',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBsAkoCzfC0FweRBytNlyzFzsz4qU0KHVbYBWxOafsx4xPxkjwPQdBfjEqT3U7oRGslEcqv6aoUCHVFP4uAxezTJN1tuppaSbnzxUrmCpgzVz0fmTX3PC2-LMDyh79-u2cKghYOWBj56ibscbQeFUIcTvTsuIYZw-Sb8rHJ9Sm708JzN--THN17_cz1zNmSSLZ4T2rRt0cZjTio-U8SwsIyXYTm2PdM-MSQnSx6CS7JHHQUQ9_gDXB6kOI0Jt6CE7UdMNwBhPGCseM',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAr3wDLi0WhKy1hQty_ryaIXCDVqm8zbrm9VanSoldWPRFaeIZOHbo3dbmo14VkOlCPFmJKX9RNoL8a-AqZAtFeRN44InvLXTMxbv_gtr2kJ5vKwiCgJY1appuKCpzjbJbDnhQvLrxMSCAhqjVegVxD8wNNUiJA8dtQRfD88WetQJTxYdT77-JaddRhXI3ZFFbbyxUUoiG77tiis2H_jHokYlFBV_f21nt50BoyKUd1ts0082uUba0-DH6zQaxh_3belgv3LNRqVtU',
]
</script>

<style scoped>
.masonry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  grid-auto-rows: 20px;
  gap: 2rem;
}
.product-card-tall   { grid-row-end: span 30; }
.product-card-short  { grid-row-end: span 24; }
.product-card-medium { grid-row-end: span 27; }
</style>
