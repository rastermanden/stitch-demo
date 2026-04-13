<template>
  <!-- TopNavBar -->
  <nav class="fixed top-0 w-full z-50 bg-[#FAF7F2]/90 dark:bg-stone-900/90 backdrop-blur-xl border-b border-[#C4622D]/10">
    <div class="flex justify-between items-center px-8 py-6 max-w-screen-2xl mx-auto w-full">
      <div class="flex-1 flex gap-8">
        <RouterLink
          to="/shop"
          class="font-['EB_Garamond'] uppercase tracking-[0.1em] text-sm antialiased text-[#C4622D] font-bold border-b border-[#C4622D] pb-1"
        >Shop</RouterLink>
        <RouterLink
          to="/about"
          class="font-['EB_Garamond'] uppercase tracking-[0.1em] text-sm antialiased text-stone-800 dark:text-stone-200 hover:text-[#C4622D] transition-colors"
        >About</RouterLink>
        <a class="font-['EB_Garamond'] uppercase tracking-[0.1em] text-sm antialiased text-stone-800 dark:text-stone-200 hover:text-[#C4622D] transition-colors" href="#">Story</a>
        <a class="font-['EB_Garamond'] uppercase tracking-[0.1em] text-sm antialiased text-stone-800 dark:text-stone-200 hover:text-[#C4622D] transition-colors" href="#">Workshop</a>
      </div>
      <div class="flex-1 flex justify-center">
        <RouterLink to="/" class="text-2xl font-['EB_Garamond'] tracking-[0.2em] text-[#C4622D] dark:text-[#C4622D]">TERRA</RouterLink>
      </div>
      <div class="flex-1 flex justify-end gap-6 items-center">
        <RouterLink to="/cart" class="relative hover:opacity-70 transition-opacity duration-300 active:scale-95 text-[#C4622D]">
          <span class="material-symbols-outlined">shopping_bag</span>
          <span
            v-if="cartStore.itemCount > 0"
            class="absolute -top-1.5 -right-1.5 bg-[#C4622D] text-white text-[10px] font-bold leading-none rounded-full w-4 h-4 flex items-center justify-center"
          >{{ cartStore.itemCount }}</span>
        </RouterLink>
      </div>
    </div>
  </nav>

  <main class="max-w-screen-2xl mx-auto px-8 pt-36 pb-32">
    <!-- Breadcrumb -->
    <nav class="mb-12 flex items-center gap-2 text-sm font-['Manrope'] text-stone-500">
      <RouterLink to="/" class="hover:text-[#C4622D] transition-colors">Home</RouterLink>
      <span class="text-stone-300">/</span>
      <RouterLink to="/shop" class="hover:text-[#C4622D] transition-colors">Shop</RouterLink>
      <span class="text-stone-300">/</span>
      <span class="text-stone-800">{{ product.name }}</span>
    </nav>

    <!-- Product Detail Section -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-40">
      <!-- Left: Image Gallery -->
      <div class="flex flex-col gap-6">
        <!-- Main Image -->
        <div class="aspect-[4/5] relative overflow-hidden bg-stone-100 shadow-[16px_16px_0px_0px_rgba(196,98,45,0.12)]">
          <img
            :src="galleryImages[activeImage]"
            :alt="product.name"
            class="w-full h-full object-cover transition-opacity duration-500"
          />
          <span
            v-if="product.badge"
            class="absolute top-4 left-4 bg-[#E8A87C]/90 text-[#C4622D] px-3 py-1 font-['Manrope'] text-[10px] tracking-widest uppercase"
          >{{ product.badge }}</span>
        </div>
        <!-- Thumbnails -->
        <div class="grid grid-cols-4 gap-3">
          <button
            v-for="(img, idx) in galleryImages"
            :key="idx"
            class="aspect-square overflow-hidden bg-stone-100 transition-all duration-200"
            :class="activeImage === idx
              ? 'ring-2 ring-[#C4622D] ring-offset-2'
              : 'opacity-60 hover:opacity-100'"
            @click="activeImage = idx"
          >
            <img :src="img" :alt="`${product.name} view ${idx + 1}`" class="w-full h-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Right: Product Info -->
      <div class="flex flex-col justify-start pt-4">
        <!-- Category badge -->
        <span class="font-['Manrope'] text-xs uppercase tracking-[0.2em] text-[#C4622D] mb-6 block">{{ product.category }}</span>

        <!-- Name -->
        <h1 class="font-['EB_Garamond'] text-5xl md:text-6xl lg:text-7xl tracking-widest text-stone-900 uppercase mb-6 leading-tight">
          {{ product.name }}
        </h1>

        <!-- Accent line -->
        <div class="w-16 h-[2px] bg-[#C4622D] mb-8"></div>

        <!-- Price -->
        <p class="font-['Manrope'] text-3xl text-[#C4622D] font-semibold mb-10">${{ product.price.toFixed(2) }}</p>

        <!-- Description -->
        <p class="font-['Manrope'] text-base text-stone-600 leading-[1.9] mb-10 max-w-lg">
          {{ product.description }}
        </p>

        <!-- Specs -->
        <dl class="grid grid-cols-2 gap-x-8 gap-y-4 mb-12 border-t border-stone-200 pt-8">
          <div>
            <dt class="font-['Manrope'] text-xs uppercase tracking-[0.15em] text-stone-400 mb-1">Material</dt>
            <dd class="font-['Manrope'] text-sm text-stone-800">{{ product.material }}</dd>
          </div>
          <div>
            <dt class="font-['Manrope'] text-xs uppercase tracking-[0.15em] text-stone-400 mb-1">Dimensions</dt>
            <dd class="font-['Manrope'] text-sm text-stone-800">{{ product.dimensions }}</dd>
          </div>
          <div>
            <dt class="font-['Manrope'] text-xs uppercase tracking-[0.15em] text-stone-400 mb-1">Finish</dt>
            <dd class="font-['Manrope'] text-sm text-stone-800">{{ product.finish }}</dd>
          </div>
          <div>
            <dt class="font-['Manrope'] text-xs uppercase tracking-[0.15em] text-stone-400 mb-1">Origin</dt>
            <dd class="font-['Manrope'] text-sm text-stone-800">Edinburgh, Scotland</dd>
          </div>
        </dl>

        <!-- Quantity Selector -->
        <div class="flex items-center gap-6 mb-8">
          <span class="font-['Manrope'] text-xs uppercase tracking-[0.15em] text-stone-500">Quantity</span>
          <div class="flex items-center border border-stone-300">
            <button
              class="w-10 h-10 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors disabled:opacity-40"
              :disabled="quantity <= 1"
              @click="quantity = Math.max(1, quantity - 1)"
            >
              <span class="material-symbols-outlined text-base">remove</span>
            </button>
            <span class="w-12 h-10 flex items-center justify-center font-['Manrope'] text-stone-900 font-semibold border-x border-stone-300 text-sm">{{ quantity }}</span>
            <button
              class="w-10 h-10 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors"
              @click="quantity++"
            >
              <span class="material-symbols-outlined text-base">add</span>
            </button>
          </div>
        </div>

        <!-- Add to Cart -->
        <div class="flex flex-col sm:flex-row gap-4 mb-10">
          <button
            class="flex-1 py-5 bg-[#276659] text-white font-['Manrope'] text-sm tracking-widest uppercase hover:shadow-[4px_4px_0px_0px_rgba(153,66,13,1)] transition-all active:scale-[0.98] font-semibold"
            @click="handleAddToCart"
          >Add to Cart — ${{ (product.price * quantity).toFixed(2) }}</button>
          <button
            class="px-8 py-5 border border-stone-300 text-stone-600 font-['Manrope'] text-sm tracking-widest uppercase hover:border-[#C4622D] hover:text-[#C4622D] transition-all"
          >
            <span class="material-symbols-outlined align-middle text-base">favorite_border</span>
          </button>
        </div>

        <!-- Added confirmation -->
        <transition name="fade">
          <p v-if="addedToCart" class="font-['Manrope'] text-sm text-[#276659] flex items-center gap-2">
            <span class="material-symbols-outlined text-base">check_circle</span>
            Added to cart!
          </p>
        </transition>

        <!-- Care notes -->
        <div class="border-t border-stone-200 pt-8 mt-4">
          <p class="font-['Manrope'] text-xs text-stone-400 leading-[1.8] tracking-wide">
            Each piece is unique — minor variations in glaze and form are part of its character. Hand-wash recommended.
          </p>
        </div>
      </div>
    </section>

    <!-- Related Products -->
    <section>
      <div class="flex justify-between items-end mb-16">
        <h2 class="font-['EB_Garamond'] text-4xl md:text-5xl tracking-widest text-stone-900 uppercase">You May Also Like</h2>
        <RouterLink
          to="/shop"
          class="font-['Manrope'] text-xs uppercase tracking-widest text-[#C4622D] border-b border-[#C4622D] pb-1 hover:opacity-70 transition-opacity hidden md:block"
        >View All</RouterLink>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
        <div
          v-for="(related, index) in relatedProducts"
          :key="related.id"
          class="group relative bg-[#FAF7F2] flex flex-col transition-transform duration-500 hover:-translate-x-1 hover:-translate-y-1"
          :class="index === 1 ? 'md:mt-12' : ''"
        >
          <RouterLink :to="`/product/${related.id}`" class="aspect-[3/4] relative overflow-hidden bg-stone-100 shadow-[12px_12px_0px_0px_rgba(196,98,45,0.12)] block">
            <img
              :src="relatedImages[index % relatedImages.length]"
              :alt="related.name"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span
              v-if="related.badge"
              class="absolute top-4 left-4 bg-[#E8A87C]/90 text-[#C4622D] px-3 py-1 font-['Manrope'] text-[10px] tracking-widest uppercase"
            >{{ related.badge }}</span>
          </RouterLink>
          <div class="mt-8">
            <h3 class="font-['EB_Garamond'] text-2xl uppercase tracking-widest mb-2 text-stone-900">{{ related.name }}</h3>
            <p class="font-['Manrope'] text-lg text-[#C4622D] mb-6">${{ related.price.toFixed(2) }}</p>
            <button
              class="w-full py-4 bg-[#276659] text-white font-['Manrope'] text-sm tracking-widest uppercase hover:shadow-[4px_4px_0px_0px_rgba(153,66,13,1)] transition-all active:scale-[0.98]"
              @click="cartStore.addItem(related)"
            >ADD TO CART</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="w-full border-t border-[#C4622D]/15 bg-[#FAF7F2] dark:bg-stone-950">
    <div class="flex flex-row justify-between items-center px-8 py-12 max-w-screen-2xl mx-auto">
      <div class="flex flex-col gap-2">
        <span class="font-['EB_Garamond'] tracking-widest text-lg text-stone-800 dark:text-stone-100">TERRA</span>
        <p class="font-['Manrope'] text-xs leading-[1.8] antialiased text-stone-600 dark:text-stone-400">© 2026 Terra Ceramics</p>
      </div>
      <div class="flex gap-10">
        <RouterLink to="/shop" class="font-['Manrope'] text-xs leading-[1.8] antialiased text-stone-600 dark:text-stone-400 hover:text-[#2D6B5E] transition-colors">Shop</RouterLink>
        <RouterLink to="/about" class="font-['Manrope'] text-xs leading-[1.8] antialiased text-stone-600 dark:text-stone-400 hover:text-[#2D6B5E] transition-colors">About</RouterLink>
        <a class="font-['Manrope'] text-xs leading-[1.8] antialiased text-stone-600 dark:text-stone-400 hover:text-[#2D6B5E] transition-colors" href="#">Contact</a>
      </div>
      <div class="flex gap-4">
        <span class="material-symbols-outlined text-stone-400">share</span>
        <span class="material-symbols-outlined text-stone-400">favorite_border</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart.js'
import { products } from '@/data/products.js'

const route = useRoute()
const cartStore = useCartStore()

const product = computed(() => products.find(p => p.id === route.params.id) || products[0])

const activeImage = ref(0)
const quantity = ref(1)
const addedToCart = ref(false)

// Gallery images — one per product using the CDN images from the shop design
const productGalleryMap = {
  'bowl-01': [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDzl_g0tTtgc0EFiYE9kn7u1nZmrqubzvGQhdC1vtLjHURCjn-ZnNuySoPFPc9pHKRcfn6iD0G1mMJ_5YsVcLmpYMRn-VwZTDvLG97JhJ90ZJLl7MbBivwXQBDCKoTaKv_RAYdExYIFujbFKa2w7Uwxi23VAuoIFh0Zf-l0FYqReWHFXH9ABcgCn_bFbpH7zlmhlS-8zoAZCIm9jo1lAs157d8l3lgIvhp7US4LelQi0qpbcoDSk9Rulw8hrJFf9FB_7u6jyIuK5K8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBG1uCES1JrWg6mX0KvqmpXu5HIEgUyemrN1Y13wBUpQEQxbGTtAQ9MFyygGR51FUHd_wyYftVx9PC1tI3NbZVywg0CKKGb8kH-JYWfmIAQe_VqAYnjVs7iG0r6dhXUGf2zqVqTZx3N5ixnxy88OlEn2y7mLfcgrIlLy4PizH0aPaH7WYyefkdbMPUvGmll0iMX_xhYmOnH-7oF_linyGjX_FnJeKCfDTb9CcAXIcTniF2fXyVOEKK-4lX3LtTs-NAkXaWSaGl1Qkg',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBUcszV66WpxLI-jNRJ5bZjzVaDEdNdO40-O1xCp_FII-cBAbDdsunzYeuit2YpXA_xgzLZYRpXSQVX2D_vQCJXGfrJoY9jwFSElG5pam9k8BwBnajWmWj4LyOVdBB5fof22I6TBnHsOZPitfE1xOvE95gigw2_632IJndCLFVeu2ixYMBmBqZmIk0qDI-0lxkZMi9qq_DxWgRWGdmFG-YqMMI1_f-_QzZ6SMqI74LEYtmHzJBKUIBD2Vph2gsJclq3f2jzAkiREic',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuARPfxfQFIEItUOPnrKjKmhLknMnB4VHSkso-VQqzHkVT43IqEtv4fkOsp5pxkSuc7N7PX7Mrz4s0YPwAfhn3p6HicDJ4tiLy9oaFkUWaip_UXMbrR-bMyEW74xDCI16TUxELTIysnEwkss-g8avq8sI33frxfOj8kBZloHXyjqr67veBA0faTs9JDOFrHsksHYOiF6_cWND-a5irCZ3LhYwj6BTcLfrAQdMOHaMW8q9vpBz7aq2kl_HHayhrpMhwzXdfExfRfw-yM',
  ],
  'mug-01': [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDDiUHkzSTHe2n5I4ZuIlLnGsgtoB2jxcLYH4MhYL_CWvQP2RoAh9Fb_LhLfYu0JyECeBIlXNiMYqR8R0ezvRuJqrgiNTFc4LGn04GPgUIJsnuiGqfOAL5vT8zv6zjg253lkkVLdhOihKpWR_TPJeG-6s2ISWJ_urLGneSDoKtTmaDJHHozD74UlFI87a6Vg0hqHI_DvyedR5IVZrSogelKQXOavUpHCeKOgMGxILdXVy8j-R0h5Zp0vE2wZ9miJX1ar4J6tuWxwt0',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCTHRN4qjnqLZIfcO0qavVHOhK3Phtpnw4dZeowULd9C-BetEBCQBADyeVocIixr1U0qszMm9kK9mCX0VDG5lM5dir_JYE7-gm-9u0nyIYjyVSrqERSYFyFZNzGelPvlmnGlXwtqJZ9Eq4tkV3FAGs-E1Mqpkr0NN7aoVYSGJ7KmVDffsArwSaxRGEgzQR8bpUQA5ntL_GAqyn48aXLF5z60xWefcfZvYZzhJ352yMtFZUSBKkQRGw53vBc2DsiAqjssuLGdt9lnj8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDzl_g0tTtgc0EFiYE9kn7u1nZmrqubzvGQhdC1vtLjHURCjn-ZnNuySoPFPc9pHKRcfn6iD0G1mMJ_5YsVcLmpYMRn-VwZTDvLG97JhJ90ZJLl7MbBivwXQBDCKoTaKv_RAYdExYIFujbFKa2w7Uwxi23VAuoIFh0Zf-l0FYqReWHFXH9ABcgCn_bFbpH7zlmhlS-8zoAZCIm9jo1lAs157d8l3lgIvhp7US4LelQi0qpbcoDSk9Rulw8hrJFf9FB_7u6jyIuK5K8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBG1uCES1JrWg6mX0KvqmpXu5HIEgUyemrN1Y13wBUpQEQxbGTtAQ9MFyygGR51FUHd_wyYftVx9PC1tI3NbZVywg0CKKGb8kH-JYWfmIAQe_VqAYnjVs7iG0r6dhXUGf2zqVqTZx3N5ixnxy88OlEn2y7mLfcgrIlLy4PizH0aPaH7WYyefkdbMPUvGmll0iMX_xhYmOnH-7oF_linyGjX_FnJeKCfDTb9CcAXIcTniF2fXyVOEKK-4lX3LtTs-NAkXaWSaGl1Qkg',
  ],
  'vase-01': [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuARPfxfQFIEItUOPnrKjKmhLknMnB4VHSkso-VQqzHkVT43IqEtv4fkOsp5pxkSuc7N7PX7Mrz4s0YPwAfhn3p6HicDJ4tiLy9oaFkUWaip_UXMbrR-bMyEW74xDCI16TUxELTIysnEwkss-g8avq8sI33frxfOj8kBZloHXyjqr67veBA0faTs9JDOFrHsksHYOiF6_cWND-a5irCZ3LhYwj6BTcLfrAQdMOHaMW8q9vpBz7aq2kl_HHayhrpMhwzXdfExfRfw-yM',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCoY28w3J0_oWm_MEgioHv3xqLnn_BjznF2aBkA-pmVftIhYtjfjjx1F94StgjNkbbYpSntHNCyo2Amx1pF6js7lX_1tKK9TCY_1SJCF1lMeD4ghsiU5UDi_7SonQKJvEtooF_AZ5RqAbeFmbHX_QAjnt40AncUoHdNmmn76nHM2AEthC-0gLnarpqzfsK0R3Cd4-SFj5R7DkL2dcQZ9CLPJxqdn0PjrJzZrqELGgfulcMIoEdL_ie7z6eO6OpaLALTTtBLcUPJc1Q',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDDiUHkzSTHe2n5I4ZuIlLnGsgtoB2jxcLYH4MhYL_CWvQP2RoAh9Fb_LhLfYu0JyECeBIlXNiMYqR8R0ezvRuJqrgiNTFc4LGn04GPgUIJsnuiGqfOAL5vT8zv6zjg253lkkVLdhOihKpWR_TPJeG-6s2ISWJ_urLGneSDoKtTmaDJHHozD74UlFI87a6Vg0hqHI_DvyedR5IVZrSogelKQXOavUpHCeKOgMGxILdXVy8j-R0h5Zp0vE2wZ9miJX1ar4J6tuWxwt0',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBUcszV66WpxLI-jNRJ5bZjzVaDEdNdO40-O1xCp_FII-cBAbDdsunzYeuit2YpXA_xgzLZYRpXSQVX2D_vQCJXGfrJoY9jwFSElG5pam9k8BwBnajWmWj4LyOVdBB5fof22I6TBnHsOZPitfE1xOvE95gigw2_632IJndCLFVeu2ixYMBmBqZmIk0qDI-0lxkZMi9qq_DxWgRWGdmFG-YqMMI1_f-_QzZ6SMqI74LEYtmHzJBKUIBD2Vph2gsJclq3f2jzAkiREic',
  ],
  'bowl-02': [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBUcszV66WpxLI-jNRJ5bZjzVaDEdNdO40-O1xCp_FII-cBAbDdsunzYeuit2YpXA_xgzLZYRpXSQVX2D_vQCJXGfrJoY9jwFSElG5pam9k8BwBnajWmWj4LyOVdBB5fof22I6TBnHsOZPitfE1xOvE95gigw2_632IJndCLFVeu2ixYMBmBqZmIk0qDI-0lxkZMi9qq_DxWgRWGdmFG-YqMMI1_f-_QzZ6SMqI74LEYtmHzJBKUIBD2Vph2gsJclq3f2jzAkiREic',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDzl_g0tTtgc0EFiYE9kn7u1nZmrqubzvGQhdC1vtLjHURCjn-ZnNuySoPFPc9pHKRcfn6iD0G1mMJ_5YsVcLmpYMRn-VwZTDvLG97JhJ90ZJLl7MbBivwXQBDCKoTaKv_RAYdExYIFujbFKa2w7Uwxi23VAuoIFh0Zf-l0FYqReWHFXH9ABcgCn_bFbpH7zlmhlS-8zoAZCIm9jo1lAs157d8l3lgIvhp7US4LelQi0qpbcoDSk9Rulw8hrJFf9FB_7u6jyIuK5K8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBG1uCES1JrWg6mX0KvqmpXu5HIEgUyemrN1Y13wBUpQEQxbGTtAQ9MFyygGR51FUHd_wyYftVx9PC1tI3NbZVywg0CKKGb8kH-JYWfmIAQe_VqAYnjVs7iG0r6dhXUGf2zqVqTZx3N5ixnxy88OlEn2y7mLfcgrIlLy4PizH0aPaH7WYyefkdbMPUvGmll0iMX_xhYmOnH-7oF_linyGjX_FnJeKCfDTb9CcAXIcTniF2fXyVOEKK-4lX3LtTs-NAkXaWSaGl1Qkg',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuARPfxfQFIEItUOPnrKjKmhLknMnB4VHSkso-VQqzHkVT43IqEtv4fkOsp5pxkSuc7N7PX7Mrz4s0YPwAfhn3p6HicDJ4tiLy9oaFkUWaip_UXMbrR-bMyEW74xDCI16TUxELTIysnEwkss-g8avq8sI33frxfOj8kBZloHXyjqr67veBA0faTs9JDOFrHsksHYOiF6_cWND-a5irCZ3LhYwj6BTcLfrAQdMOHaMW8q9vpBz7aq2kl_HHayhrpMhwzXdfExfRfw-yM',
  ],
  'plate-01': [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA2WR5eUlKFglcHl-kiFEq8iuPnUwxzmgNGmqssqYOvmiyTPdNPi1WdoQGXO9HdT2fL0sEqtxISLgNrRwTYYlE0kDb7YTC2krcxvYjXJT5p_lJ3jee4zyAqE3XReEcu-sfkm7gHib7mENybF0hTOU0sJxPtBLwYQ6ZPaGqdET88FZA1N3apPs1QNhb27RN7-hR2QVVDkNfr6V7LgciTHU7nZk8iV0g5kjvpMkzMPF0fX5jsSbWGmY5L3TNnl0h1HagywtZdGhUIsc8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBUcszV66WpxLI-jNRJ5bZjzVaDEdNdO40-O1xCp_FII-cBAbDdsunzYeuit2YpXA_xgzLZYRpXSQVX2D_vQCJXGfrJoY9jwFSElG5pam9k8BwBnajWmWj4LyOVdBB5fof22I6TBnHsOZPitfE1xOvE95gigw2_632IJndCLFVeu2ixYMBmBqZmIk0qDI-0lxkZMi9qq_DxWgRWGdmFG-YqMMI1_f-_QzZ6SMqI74LEYtmHzJBKUIBD2Vph2gsJclq3f2jzAkiREic',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDzl_g0tTtgc0EFiYE9kn7u1nZmrqubzvGQhdC1vtLjHURCjn-ZnNuySoPFPc9pHKRcfn6iD0G1mMJ_5YsVcLmpYMRn-VwZTDvLG97JhJ90ZJLl7MbBivwXQBDCKoTaKv_RAYdExYIFujbFKa2w7Uwxi23VAuoIFh0Zf-l0FYqReWHFXH9ABcgCn_bFbpH7zlmhlS-8zoAZCIm9jo1lAs157d8l3lgIvhp7US4LelQi0qpbcoDSk9Rulw8hrJFf9FB_7u6jyIuK5K8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDDiUHkzSTHe2n5I4ZuIlLnGsgtoB2jxcLYH4MhYL_CWvQP2RoAh9Fb_LhLfYu0JyECeBIlXNiMYqR8R0ezvRuJqrgiNTFc4LGn04GPgUIJsnuiGqfOAL5vT8zv6zjg253lkkVLdhOihKpWR_TPJeG-6s2ISWJ_urLGneSDoKtTmaDJHHozD74UlFI87a6Vg0hqHI_DvyedR5IVZrSogelKQXOavUpHCeKOgMGxILdXVy8j-R0h5Zp0vE2wZ9miJX1ar4J6tuWxwt0',
  ],
  'vase-02': [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCoY28w3J0_oWm_MEgioHv3xqLnn_BjznF2aBkA-pmVftIhYtjfjjx1F94StgjNkbbYpSntHNCyo2Amx1pF6js7lX_1tKK9TCY_1SJCF1lMeD4ghsiU5UDi_7SonQKJvEtooF_AZ5RqAbeFmbHX_QAjnt40AncUoHdNmmn76nHM2AEthC-0gLnarpqzfsK0R3Cd4-SFj5R7DkL2dcQZ9CLPJxqdn0PjrJzZrqELGgfulcMIoEdL_ie7z6eO6OpaLALTTtBLcUPJc1Q',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuARPfxfQFIEItUOPnrKjKmhLknMnB4VHSkso-VQqzHkVT43IqEtv4fkOsp5pxkSuc7N7PX7Mrz4s0YPwAfhn3p6HicDJ4tiLy9oaFkUWaip_UXMbrR-bMyEW74xDCI16TUxELTIysnEwkss-g8avq8sI33frxfOj8kBZloHXyjqr67veBA0faTs9JDOFrHsksHYOiF6_cWND-a5irCZ3LhYwj6BTcLfrAQdMOHaMW8q9vpBz7aq2kl_HHayhrpMhwzXdfExfRfw-yM',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDzl_g0tTtgc0EFiYE9kn7u1nZmrqubzvGQhdC1vtLjHURCjn-ZnNuySoPFPc9pHKRcfn6iD0G1mMJ_5YsVcLmpYMRn-VwZTDvLG97JhJ90ZJLl7MbBivwXQBDCKoTaKv_RAYdExYIFujbFKa2w7Uwxi23VAuoIFh0Zf-l0FYqReWHFXH9ABcgCn_bFbpH7zlmhlS-8zoAZCIm9jo1lAs157d8l3lgIvhp7US4LelQi0qpbcoDSk9Rulw8hrJFf9FB_7u6jyIuK5K8',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBUcszV66WpxLI-jNRJ5bZjzVaDEdNdO40-O1xCp_FII-cBAbDdsunzYeuit2YpXA_xgzLZYRpXSQVX2D_vQCJXGfrJoY9jwFSElG5pam9k8BwBnajWmWj4LyOVdBB5fof22I6TBnHsOZPitfE1xOvE95gigw2_632IJndCLFVeu2ixYMBmBqZmIk0qDI-0lxkZMi9qq_DxWgRWGdmFG-YqMMI1_f-_QzZ6SMqI74LEYtmHzJBKUIBD2Vph2gsJclq3f2jzAkiREic',
  ],
}

const fallbackImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDzl_g0tTtgc0EFiYE9kn7u1nZmrqubzvGQhdC1vtLjHURCjn-ZnNuySoPFPc9pHKRcfn6iD0G1mMJ_5YsVcLmpYMRn-VwZTDvLG97JhJ90ZJLl7MbBivwXQBDCKoTaKv_RAYdExYIFujbFKa2w7Uwxi23VAuoIFh0Zf-l0FYqReWHFXH9ABcgCn_bFbpH7zlmhlS-8zoAZCIm9jo1lAs157d8l3lgIvhp7US4LelQi0qpbcoDSk9Rulw8hrJFf9FB_7u6jyIuK5K8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBG1uCES1JrWg6mX0KvqmpXu5HIEgUyemrN1Y13wBUpQEQxbGTtAQ9MFyygGR51FUHd_wyYftVx9PC1tI3NbZVywg0CKKGb8kH-JYWfmIAQe_VqAYnjVs7iG0r6dhXUGf2zqVqTZx3N5ixnxy88OlEn2y7mLfcgrIlLy4PizH0aPaH7WYyefkdbMPUvGmll0iMX_xhYmOnH-7oF_linyGjX_FnJeKCfDTb9CcAXIcTniF2fXyVOEKK-4lX3LtTs-NAkXaWSaGl1Qkg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARPfxfQFIEItUOPnrKjKmhLknMnB4VHSkso-VQqzHkVT43IqEtv4fkOsp5pxkSuc7N7PX7Mrz4s0YPwAfhn3p6HicDJ4tiLy9oaFkUWaip_UXMbrR-bMyEW74xDCI16TUxELTIysnEwkss-g8avq8sI33frxfOj8kBZloHXyjqr67veBA0faTs9JDOFrHsksHYOiF6_cWND-a5irCZ3LhYwj6BTcLfrAQdMOHaMW8q9vpBz7aq2kl_HHayhrpMhwzXdfExfRfw-yM',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBUcszV66WpxLI-jNRJ5bZjzVaDEdNdO40-O1xCp_FII-cBAbDdsunzYeuit2YpXA_xgzLZYRpXSQVX2D_vQCJXGfrJoY9jwFSElG5pam9k8BwBnajWmWj4LyOVdBB5fof22I6TBnHsOZPitfE1xOvE95gigw2_632IJndCLFVeu2ixYMBmBqZmIk0qDI-0lxkZMi9qq_DxWgRWGdmFG-YqMMI1_f-_QzZ6SMqI74LEYtmHzJBKUIBD2Vph2gsJclq3f2jzAkiREic',
]

const galleryImages = computed(() => productGalleryMap[product.value.id] ?? fallbackImages)

const relatedImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDDiUHkzSTHe2n5I4ZuIlLnGsgtoB2jxcLYH4MhYL_CWvQP2RoAh9Fb_LhLfYu0JyECeBIlXNiMYqR8R0ezvRuJqrgiNTFc4LGn04GPgUIJsnuiGqfOAL5vT8zv6zjg253lkkVLdhOihKpWR_TPJeG-6s2ISWJ_urLGneSDoKtTmaDJHHozD74UlFI87a6Vg0hqHI_DvyedR5IVZrSogelKQXOavUpHCeKOgMGxILdXVy8j-R0h5Zp0vE2wZ9miJX1ar4J6tuWxwt0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARPfxfQFIEItUOPnrKjKmhLknMnB4VHSkso-VQqzHkVT43IqEtv4fkOsp5pxkSuc7N7PX7Mrz4s0YPwAfhn3p6HicDJ4tiLy9oaFkUWaip_UXMbrR-bMyEW74xDCI16TUxELTIysnEwkss-g8avq8sI33frxfOj8kBZloHXyjqr67veBA0faTs9JDOFrHsksHYOiF6_cWND-a5irCZ3LhYwj6BTcLfrAQdMOHaMW8q9vpBz7aq2kl_HHayhrpMhwzXdfExfRfw-yM',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCoY28w3J0_oWm_MEgioHv3xqLnn_BjznF2aBkA-pmVftIhYtjfjjx1F94StgjNkbbYpSntHNCyo2Amx1pF6js7lX_1tKK9TCY_1SJCF1lMeD4ghsiU5UDi_7SonQKJvEtooF_AZ5RqAbeFmbHX_QAjnt40AncUoHdNmmn76nHM2AEthC-0gLnarpqzfsK0R3Cd4-SFj5R7DkL2dcQZ9CLPJxqdn0PjrJzZrqELGgfulcMIoEdL_ie7z6eO6OpaLALTTtBLcUPJc1Q',
]

const relatedProducts = computed(() =>
  products.filter(p => p.id !== product.value.id).slice(0, 3)
)

function handleAddToCart() {
  cartStore.addItem(product.value, quantity.value)
  addedToCart.value = true
  setTimeout(() => { addedToCart.value = false }, 2500)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
