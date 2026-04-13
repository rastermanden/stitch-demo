<template>
  <!-- Sticky Nav -->
  <nav class="fixed top-0 left-0 right-0 z-50 bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-[rgba(196,98,45,0.10)]">
    <div class="max-w-screen-xl mx-auto px-8 h-20 flex items-center justify-between">
      <RouterLink to="/" class="font-headline text-2xl tracking-widest text-[#C4622D] uppercase">Terra</RouterLink>
      <div class="hidden md:flex items-center gap-10">
        <RouterLink to="/shop" class="font-body text-sm uppercase tracking-widest text-stone-600 hover:text-[#C4622D] transition-colors">Shop</RouterLink>
        <RouterLink to="/about" class="font-body text-sm uppercase tracking-widest text-stone-600 hover:text-[#C4622D] transition-colors">About</RouterLink>
        <RouterLink to="/cart" class="relative font-body text-sm uppercase tracking-widest text-stone-600 hover:text-[#C4622D] transition-colors">
          <span class="material-symbols-outlined text-xl">shopping_bag</span>
          <span v-if="cartStore.itemCount > 0" class="absolute -top-2 -right-2 bg-[#C4622D] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{{ cartStore.itemCount }}</span>
        </RouterLink>
      </div>
    </div>
  </nav>

  <div class="min-h-screen bg-[#FAF7F2]">

    <!-- Page Header -->
    <div class="max-w-screen-xl mx-auto px-8 pt-36 pb-12">
      <p class="font-body text-xs uppercase tracking-[0.3em] text-[#C4622D] mb-4">Terra Ceramics</p>
      <h1 class="font-headline text-6xl tracking-widest text-stone-900">Your Cart</h1>
      <p class="font-body text-stone-400 mt-2">{{ cartStore.itemCount }} {{ cartStore.itemCount === 1 ? 'item' : 'items' }}</p>
    </div>

    <!-- Empty Cart State -->
    <div v-if="cartStore.items.length === 0" class="max-w-screen-xl mx-auto px-8 py-32 text-center">
      <span class="material-symbols-outlined text-6xl text-stone-300">shopping_bag</span>
      <p class="font-headline text-3xl italic text-stone-400 mt-6">Your cart is empty</p>
      <RouterLink to="/shop" class="inline-block mt-8 bg-[#2D6B5E] text-white font-body text-sm uppercase tracking-widest px-10 py-4 hover:bg-[#1f4a41] transition-colors">
        Browse the Collection
      </RouterLink>
    </div>

    <!-- Cart Content -->
    <div v-else class="max-w-screen-xl mx-auto px-8 pb-32">
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start">

        <!-- Left: Line Items -->
        <div>
          <div v-for="item in cartStore.items" :key="item.id" class="flex gap-6 py-8 border-b border-stone-200">
            <!-- image -->
            <div class="w-24 h-24 bg-stone-100 flex-shrink-0 overflow-hidden">
              <img v-if="item.image" :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
              <div v-else class="w-full h-full bg-stone-100"></div>
            </div>
            <!-- info -->
            <div class="flex-1">
              <RouterLink :to="'/product/' + item.id" class="font-headline text-xl text-stone-900 hover:text-[#C4622D] transition-colors">{{ item.name }}</RouterLink>
              <p class="font-body text-sm text-stone-400 mt-1">{{ item.material }} · {{ item.finish }}</p>
              <div class="flex items-center justify-between mt-4">
                <!-- quantity -->
                <div class="flex items-center border border-stone-200 w-fit">
                  <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)" class="w-9 h-9 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors font-body text-lg">−</button>
                  <span class="w-10 h-9 flex items-center justify-center font-body text-sm text-stone-900 border-x border-stone-200">{{ item.quantity }}</span>
                  <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)" class="w-9 h-9 flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors font-body text-lg">+</button>
                </div>
                <!-- price + remove -->
                <div class="text-right">
                  <p class="font-body font-bold text-[#C4622D] text-lg">£{{ (item.price * item.quantity).toFixed(2) }}</p>
                  <button @click="cartStore.removeItem(item.id)" class="font-body text-xs text-stone-400 hover:text-[#C4622D] underline mt-1 transition-colors">Remove</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Continue shopping -->
          <div class="mt-8">
            <RouterLink to="/shop" class="font-body text-sm uppercase tracking-widest text-[#C4622D] hover:text-[#a04e23] transition-colors flex items-center gap-2">
              <span class="material-symbols-outlined text-base">arrow_back</span>
              Continue Shopping
            </RouterLink>
          </div>
        </div>

        <!-- Right: Order Summary -->
        <div class="bg-white border border-stone-200 p-8 lg:sticky lg:top-28">
          <h2 class="font-headline text-2xl tracking-widest text-stone-900 mb-6">Order Summary</h2>
          <div class="space-y-3 font-body text-sm">
            <div class="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>£{{ cartStore.total.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-stone-600">
              <span>Shipping</span>
              <span class="text-[#2D6B5E] font-medium">Free</span>
            </div>
            <div class="flex justify-between text-stone-600">
              <span>Estimated tax</span>
              <span>Calculated at checkout</span>
            </div>
          </div>
          <div class="border-t border-stone-200 my-6"></div>
          <div class="flex justify-between font-body">
            <span class="text-stone-900 font-semibold uppercase tracking-widest text-xs">Total</span>
            <span class="text-[#C4622D] font-bold text-2xl">£{{ cartStore.total.toFixed(2) }}</span>
          </div>
          <button class="w-full mt-8 bg-[#2D6B5E] text-white font-body text-sm uppercase tracking-widest py-5 hover:bg-[#1f4a41] transition-colors">
            Proceed to Checkout
          </button>
          <!-- Trust signals -->
          <div class="mt-6 space-y-2">
            <div class="flex items-center gap-2 text-xs text-stone-400 font-body">
              <span class="material-symbols-outlined text-base">lock</span>
              Secure checkout
            </div>
            <div class="flex items-center gap-2 text-xs text-stone-400 font-body">
              <span class="material-symbols-outlined text-base">volunteer_activism</span>
              Handmade to order
            </div>
            <div class="flex items-center gap-2 text-xs text-stone-400 font-body">
              <span class="material-symbols-outlined text-base">local_shipping</span>
              Free UK shipping
            </div>
          </div>
          <!-- Payment icons -->
          <div class="mt-6 pt-6 border-t border-stone-100">
            <p class="font-body text-xs text-stone-300 uppercase tracking-widest mb-3">We accept</p>
            <div class="flex gap-3 text-xs text-stone-400 font-body">
              <span class="border border-stone-200 px-3 py-1">Visa</span>
              <span class="border border-stone-200 px-3 py-1">Mastercard</span>
              <span class="border border-stone-200 px-3 py-1">PayPal</span>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- You May Also Like -->
    <div class="max-w-screen-xl mx-auto px-8 py-24 border-t border-stone-200">
      <p class="font-body text-xs uppercase tracking-[0.3em] text-[#C4622D] mb-4">Discover More</p>
      <h2 class="font-headline text-4xl tracking-widest text-stone-900 mb-16">You May Also Like</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div v-for="(product, i) in suggestedProducts" :key="product.id" :class="i === 1 ? 'mt-8' : i === 2 ? 'mt-4' : ''">
          <RouterLink :to="'/product/' + product.id" class="group block">
            <div class="aspect-[3/4] bg-stone-100 overflow-hidden relative shadow-[12px_12px_0px_0px_rgba(196,98,45,0.1)] group-hover:shadow-[16px_16px_0px_0px_rgba(196,98,45,0.15)] transition-shadow duration-300">
              <div class="absolute inset-0 bg-stone-200 group-hover:scale-105 transition-transform duration-700"></div>
              <div v-if="product.badge" class="absolute top-4 left-4 bg-[#E8A87C]/20 text-[#C4622D] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-body font-semibold">{{ product.badge }}</div>
            </div>
            <div class="mt-5">
              <h3 class="font-headline text-2xl tracking-wide text-stone-900">{{ product.name }}</h3>
              <p class="font-body text-lg text-[#C4622D] font-bold mt-1">£{{ product.price }}</p>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

  </div>

  <!-- Footer -->
  <footer class="border-t border-[rgba(196,98,45,0.15)] py-10">
    <div class="max-w-screen-xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="font-headline text-xl tracking-widest text-[#C4622D] uppercase">Terra Ceramics</p>
      <p class="font-body text-xs text-stone-400 tracking-wide">© 2026 Terra Ceramics · Edinburgh · All rights reserved</p>
      <div class="flex gap-6">
        <RouterLink to="/shop" class="font-body text-xs uppercase tracking-widest text-stone-400 hover:text-[#C4622D] transition-colors">Shop</RouterLink>
        <RouterLink to="/about" class="font-body text-xs uppercase tracking-widest text-stone-400 hover:text-[#C4622D] transition-colors">About</RouterLink>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { products } from '@/data/products.js'

const cartStore = useCartStore()
const suggestedProducts = computed(() => products.slice(0, 3))
</script>
