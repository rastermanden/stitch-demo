<template>
  <!-- TopNavBar -->
  <nav class="fixed top-0 w-full z-50 bg-[#FAF7F2]/80 backdrop-blur-md dark:bg-stone-900/80 border-b border-[#C4622D]/10 flex justify-between items-center px-8 py-4">
    <div class="flex items-center gap-12">
      <RouterLink to="/" class="text-xl font-bold tracking-[0.2em] text-[#C4622D] dark:text-[#C4622D] font-headline">TERRA</RouterLink>
      <div class="hidden md:flex gap-8">
        <RouterLink
          to="/shop"
          class="text-[#276659] dark:text-[#427f71] font-medium font-body tracking-widest uppercase text-xs hover:text-[#C4622D] transition-colors duration-300"
        >SHOP</RouterLink>
        <RouterLink
          to="/about"
          class="text-[#1c1c19] dark:text-[#fcf9f4] font-body tracking-widest uppercase text-xs hover:text-[#C4622D] transition-colors duration-300"
        >ABOUT</RouterLink>
        <a
          class="text-[#1c1c19] dark:text-[#fcf9f4] font-body tracking-widest uppercase text-xs hover:text-[#C4622D] transition-colors duration-300"
          href="#"
        >JOURNAL</a>
      </div>
    </div>
    <div class="flex items-center gap-6">
      <button class="scale-95 active:opacity-80 transition-transform text-[#1c1c19] dark:text-[#fcf9f4]">
        <span class="material-symbols-outlined">search</span>
      </button>
      <RouterLink to="/cart" class="relative scale-95 active:opacity-80 transition-transform text-[#1c1c19] dark:text-[#fcf9f4]">
        <span class="material-symbols-outlined">shopping_bag</span>
        <span
          v-if="cartStore.itemCount > 0"
          class="absolute -top-2 -right-2 bg-[#C4622D] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full"
        >{{ cartStore.itemCount }}</span>
      </RouterLink>
      <!-- Mobile menu toggle -->
      <button
        class="md:hidden text-[#1c1c19] dark:text-[#fcf9f4] hover:opacity-80 transition-opacity material-symbols-outlined"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >{{ mobileMenuOpen ? 'close' : 'menu' }}</button>
    </div>
  </nav>

  <!-- Mobile menu -->
  <div
    v-if="mobileMenuOpen"
    class="fixed top-[65px] left-0 w-full z-40 md:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#C4622D]/10 px-8 py-6 flex flex-col gap-6"
  >
    <RouterLink to="/shop" class="text-[#276659] font-medium tracking-widest uppercase text-sm" @click="mobileMenuOpen = false">Shop</RouterLink>
    <RouterLink to="/about" class="text-[#C4622D] font-semibold tracking-widest uppercase text-sm" @click="mobileMenuOpen = false">About</RouterLink>
    <a class="text-[#1c1c19] hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm" href="#">Journal</a>
  </div>

  <main>
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div class="absolute inset-0 bg-gradient-to-br from-[#C4622D] to-[#E8A87C]"></div>
      <div class="absolute inset-0 grain-overlay"></div>
      <div class="container mx-auto px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div class="w-full md:w-1/2 text-white">
          <span class="inline-block font-body text-xs mb-6 tracking-widest uppercase bg-white/10 px-4 py-1 backdrop-blur-sm border border-white/20">New Spring Collection</span>
          <h1 class="text-6xl md:text-8xl font-headline leading-none mb-8 whitespace-pre-line">Handcrafted.
Fired.
Yours.</h1>
          <p class="text-xl font-body font-light tracking-wide mb-12 max-w-md text-white/90">Curated stoneware for the modern home, shaped by hand in the heart of Edinburgh.</p>
          <div class="flex flex-col sm:flex-row gap-4">
            <RouterLink
              to="/shop"
              class="bg-[#2D6B5E] text-white px-10 py-5 rounded-none font-body uppercase tracking-widest text-sm hover:bg-[#276659] transition-all transform active:scale-95 text-center"
            >Shop Collection</RouterLink>
            <button class="border-2 border-white text-white px-10 py-5 rounded-none font-body uppercase tracking-widest text-sm hover:bg-white hover:text-[#C4622D] transition-all transform active:scale-95">Our Story</button>
          </div>
        </div>
        <div class="w-full md:w-1/2 relative flex justify-center">
          <!-- Geometric Moss Accent -->
          <div class="absolute -z-10 w-64 h-64 bg-[#276659]/20 top-1/2 left-1/2 -translate-x-1/3 -translate-y-1/2"></div>
          <div class="relative">
            <img
              alt="Artisan ceramic vessel"
              class="w-80 md:w-[450px] object-cover custom-terracotta-shadow grayscale-[0.2] contrast-[1.1]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeAR8CJ4plK7fVAtQmgpPW7B3PttdIJu-5zYz72PBG_WJCGLsvoa1OFJFmHowpFponxz1AnJhzp4OVq_IGWoY7CWx4_drKemleZSU9cgxTZoSVMvmrNE3MUDjvMbtXE7D9LkNtpF_RWi7B10ce6VrtJ71ipyUG5lJON-zGkXjO3d-5-VeYVcMgSIi40NLykhEY6TWBqgg9ctyM1WQ_Zg0G6zZwFFSbf3VqRX7iROdkE1iCzMUjC0UAwJVZFAkmDR5VnWcHMVFHK6I"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-32 px-8 bg-[#fcf9f4]">
      <div class="max-w-7xl mx-auto">
        <div class="mb-24">
          <h2 class="text-4xl md:text-5xl font-headline tracking-[0.2em] text-[#1c1c19] uppercase mb-4">CURATED ESSENTIALS</h2>
          <div class="w-24 h-px bg-[#9c440f]/30"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <!-- Product 1 -->
          <div class="group flex flex-col">
            <div class="h-[500px] overflow-hidden bg-[#f0ede9] mb-6 relative">
              <img
                alt="Ochre Serving Bowl"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZbdxHISYIG-NQr8Yb41tK_BvDNPZk76aUQYVOdoKn6-30T8OdCm6lfVSL-GemJL1XJpnQZsaNHPCZEGeia22O1aj5aT3mLD4Hw-Kjiok6eNy0to1vF08D3FyndYMUlpK8ToszkcrBxvq7YdAq2jV2QnmVfVARtZaQvhHIdygwyPAwh8vQYXabmUhmOk2Xlz2WuqRzyQtJPtfeMIfcpEg1rgkNmkkEOt2wIq9DsFzyxsfdwo4ngcbsu4agR54_z0wJK1_203HQY8I"
              />
              <button class="absolute bottom-0 left-0 w-full bg-[#276659] py-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-body tracking-widest uppercase text-xs">Add to Cart</button>
            </div>
            <h3 class="text-2xl font-headline mb-2">Ochre Serving Bowl</h3>
            <p class="font-body text-[#9c440f] text-lg">$145</p>
          </div>
          <!-- Product 2 -->
          <div class="group flex flex-col md:mt-16">
            <div class="h-[500px] overflow-hidden bg-[#f0ede9] mb-6 relative">
              <img
                alt="Ash Glaze Mug"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrWtC7TKi1qHI0kHlUxCDuFlxVfakjNTWtIa1Hs4PhtYXemAmgidZZvt12y4ap8gjV-ROAhYwQKQTOXyI3teMrini2AhAeq47ZNgmw-0ydA1DX3bStIaZSpC77tyTZ-Lnml_UlUgEse5FuPy7d2OrGcyvsx_GKnNuB8E5toeiyWD20wywYyTwybp0Y-zyDKUfpadE0BIhoUVHIJLaf1G80Q7g22AIqzF1zSwJExdlcT464f7lG7bJuMRuDN7TPV2X7RCAeTQ19DqA"
              />
              <button class="absolute bottom-0 left-0 w-full bg-[#276659] py-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-body tracking-widest uppercase text-xs">Add to Cart</button>
            </div>
            <h3 class="text-2xl font-headline mb-2">Ash Glaze Mug</h3>
            <p class="font-body text-[#9c440f] text-lg">$68</p>
          </div>
          <!-- Product 3 -->
          <div class="group flex flex-col md:mt-8">
            <div class="h-[500px] overflow-hidden bg-[#f0ede9] mb-6 relative">
              <img
                alt="Slip-Cast Bud Vase"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZzKXkxRjy99cYW6GlinCKJhl8F0rBwdg9mRgXCmMkqIusL4AdhFAajfiD3iQzjZKjx0Kuz68M7R1Irta1l4d3Q09Mv7B12XO7afY_IN8pJsZJuhSUQgq70maqGnYdYK7-n8Zr2u_hAIIIuXPY133rVMiXm0Fn3WJItcrwtOodv8rpuKamaK7eQPKBLCc-yGrHEpv-JrUJtNUXIf6_KuJSU5IwOWeha-vbI_3qBiH4eI2Dev3PzTQ5wprOxuzOTCgv9KkgP5EWOd8"
              />
              <button class="absolute bottom-0 left-0 w-full bg-[#276659] py-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-body tracking-widest uppercase text-xs">Add to Cart</button>
            </div>
            <h3 class="text-2xl font-headline mb-2">Slip-Cast Bud Vase</h3>
            <p class="font-body text-[#9c440f] text-lg">$95</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Brand Story Strip -->
    <section class="py-32 bg-[#FAF7F2]">
      <div class="max-w-4xl mx-auto px-8 text-center">
        <div class="w-16 h-px bg-[#C4622D]/20 mx-auto mb-16"></div>
        <blockquote class="text-3xl md:text-4xl font-headline italic leading-relaxed text-[#56433a] mb-20">
          "Every piece begins as a lump of clay and ends as something that holds your morning coffee, your dried flowers, your everyday rituals."
        </blockquote>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-[#C4622D]/10 pt-16">
          <div class="flex flex-col items-center">
            <span class="material-symbols-outlined text-[#C4622D] mb-4 text-3xl">blur_on</span>
            <h4 class="font-body uppercase tracking-widest text-xs font-semibold mb-2">Wheel Thrown</h4>
            <p class="text-sm font-body text-[#56433a]/70">Each vessel is uniquely shaped by hand on the wheel.</p>
          </div>
          <div class="flex flex-col items-center border-x border-[#C4622D]/10 px-8">
            <span class="material-symbols-outlined text-[#C4622D] mb-4 text-3xl">local_fire_department</span>
            <h4 class="font-body uppercase tracking-widest text-xs font-semibold mb-2">Single Kiln</h4>
            <p class="text-sm font-body text-[#56433a]/70">Fired in small batches for exceptional durability.</p>
          </div>
          <div class="flex flex-col items-center">
            <span class="material-symbols-outlined text-[#C4622D] mb-4 text-3xl">location_on</span>
            <h4 class="font-body uppercase tracking-widest text-xs font-semibold mb-2">Edinburgh Studio</h4>
            <p class="text-sm font-body text-[#56433a]/70">Crafted and shipped from our coastal Scottish atelier.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- The Curator's Note -->
    <section class="py-32 px-8 bg-[#f6f3ee]">
      <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div class="w-full md:w-1/2">
          <img
            alt="Artist working with clay"
            class="w-full h-[600px] object-cover grayscale"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuConX6SIM0i-LTIq45_FKKxETU9NOm2pjYSOsR3hDTYcUPI7kOquUOh2QYtxiT3hCp1NmCGu_jcxXNwUFtbqGRTc5TTA569JjmoaHoCyjb6MZdla687tvGB0XebsICEyIy14m4SjhjldFG8S7j48eo0GgPnA7joZJhJQ0FFvkHTlKglYoD3DAM7muBKSDRzs-_D4413x47jbyOUjThbS9WJA1iJ8_VBGVYDVSCdvEZhBNJ1b7z1eDQeKoPE5kUddQuhPw7h83oGcxo"
          />
        </div>
        <div class="w-full md:w-1/2 bg-[#f6f3ee] pl-10 border-l-4 border-[#fd8e55]">
          <h5 class="font-body uppercase tracking-[0.3em] text-[#fd8e55] mb-6 text-sm">The Curator's Note</h5>
          <p class="text-2xl font-headline italic text-[#1c1c19] leading-loose">
            We believe that the objects you surround yourself with should have a soul. Our glazes are mixed from minerals sourced locally, ensuring that the colors of the Scottish landscape are reflected in every pour.
          </p>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="bg-[#FAF7F2] dark:bg-stone-900 border-t border-[#C4622D]/20">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 px-12 py-12 w-full max-w-7xl mx-auto">
      <div class="flex flex-col gap-4">
        <RouterLink to="/" class="text-lg font-bold tracking-widest text-[#C4622D] font-headline">TERRA</RouterLink>
        <p class="font-body tracking-widest uppercase text-xs text-[#1c1c19] dark:text-[#fcf9f4]">Handmade in Edinburgh</p>
        <div class="mt-4">
          <p class="font-body tracking-widest uppercase text-xs mb-4">Newsletter</p>
          <div class="flex border-b border-[#C4622D]/30 pb-2">
            <input
              class="bg-transparent border-none focus:ring-0 w-full text-xs font-body tracking-widest placeholder:text-[#1c1c19]/30 outline-none"
              placeholder="YOUR EMAIL"
              type="email"
            />
            <button class="hover:text-[#E8A87C] transition-colors">
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <h6 class="font-body tracking-widest uppercase text-xs text-[#276659]">Navigation</h6>
        <div class="flex flex-col gap-2">
          <RouterLink to="/shop" class="font-body tracking-widest uppercase text-xs text-[#1c1c19] dark:text-[#fcf9f4] hover:opacity-70 transition-opacity">Collections</RouterLink>
          <a class="font-body tracking-widest uppercase text-xs text-[#1c1c19] dark:text-[#fcf9f4] hover:opacity-70 transition-opacity" href="#">Archive</a>
          <a class="font-body tracking-widest uppercase text-xs text-[#1c1c19] dark:text-[#fcf9f4] hover:opacity-70 transition-opacity" href="#">Stockists</a>
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <h6 class="font-body tracking-widest uppercase text-xs text-[#276659]">Contact</h6>
        <div class="flex flex-col gap-2">
          <a class="font-body tracking-widest uppercase text-xs text-[#1c1c19] dark:text-[#fcf9f4] hover:opacity-70 transition-opacity" href="#">Instagram</a>
          <a class="font-body tracking-widest uppercase text-xs text-[#1c1c19] dark:text-[#fcf9f4] hover:opacity-70 transition-opacity" href="#">Studio Visits</a>
        </div>
      </div>
    </div>
    <div class="border-t border-[#C4622D]/10 py-8 px-12 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto w-full">
      <span class="font-body tracking-widest uppercase text-[10px] text-[#1c1c19]/50">© 2024 TERRA. Handmade in Edinburgh</span>
      <div class="flex gap-8 mt-4 md:mt-0">
        <a class="font-body tracking-widest uppercase text-[10px] text-[#1c1c19]/50 hover:opacity-70" href="#">Privacy</a>
        <a class="font-body tracking-widest uppercase text-[10px] text-[#1c1c19]/50 hover:opacity-70" href="#">Terms</a>
        <a class="font-body tracking-widest uppercase text-[10px] text-[#1c1c19]/50 hover:opacity-70" href="#">Shipping</a>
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
.grain-overlay {
  background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuCQk4MgtAPNAUM4ZJ-J0RuyyKwSDllWc1_K00Uvrdu1jDKzoEXz8bDfMrXr1HgoMc1bPf0sw1vFxW2Gs13rvS6m6SrzeZpmVzuMsDVRw_TUorFbOUfkmKAmHojJwpN3no7KOH6O6Ds5pXk9V5y5znEx5laQo3V1cOIkMsshjRcBh0dEdqBQT2SDqOEV3v8Y1MR3VPA729KFmcT_bJ6e9Em847HcYNMnMtuIdgfbMcbxO5waeZwlrT0ylaOv1XmHaWKR-YKSwCGcp2g);
  opacity: 0.15;
  pointer-events: none;
}

.custom-terracotta-shadow {
  box-shadow: 20px 20px 60px rgba(196, 98, 45, 0.4);
}
</style>
