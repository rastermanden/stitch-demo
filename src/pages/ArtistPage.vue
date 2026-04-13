<template>
  <AppNav />

  <main class="pt-[65px] bg-parchment font-body">

    <!-- ═══════════════════════════════════════════ -->
    <!-- 1. HERO SECTION                             -->
    <!-- ═══════════════════════════════════════════ -->
    <section class="relative min-h-[90vh] flex items-center overflow-hidden bg-parchment">
      <!-- Subtle grain texture overlay -->
      <div class="absolute inset-0 grain-texture opacity-10 pointer-events-none z-0"></div>

      <!-- Decorative terracotta accent bar — vertical left edge -->
      <div class="absolute left-0 top-0 h-full w-1.5 bg-terracotta hidden md:block z-10"></div>

      <!-- Large decorative numeral in background -->
      <div class="absolute right-0 top-1/2 -translate-y-1/2 font-headline text-[22rem] leading-none text-terracotta/5 select-none pointer-events-none pr-8 hidden xl:block">
        SM
      </div>

      <div class="relative z-10 max-w-screen-xl mx-auto px-8 md:px-16 py-24 w-full">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">

          <!-- Text content: spans 7 cols -->
          <div class="md:col-span-7 order-2 md:order-1">
            <p class="font-body text-xs text-terracotta tracking-[0.3em] uppercase mb-6">
              Featured Artist · Oaxaca, Mexico
            </p>

            <h1 class="font-headline text-7xl md:text-9xl text-stone-800 leading-[0.9] tracking-tight mb-6">
              Sofia<br />
              <span class="text-terracotta italic">Marin</span>
            </h1>

            <p class="font-body text-base text-moss tracking-[0.2em] uppercase mb-8 font-semibold">
              Ceramicist &amp; Sculptor, Oaxaca
            </p>

            <div class="w-16 h-0.5 bg-terracotta mb-8"></div>

            <p class="font-headline text-2xl md:text-3xl text-stone-600 italic leading-relaxed max-w-lg mb-10">
              "Shaping earth into memory,<br />one vessel at a time."
            </p>

            <div class="flex flex-wrap gap-4">
              <a
                href="#artwork"
                class="bg-terracotta text-white px-8 py-4 font-body text-xs font-bold tracking-[0.2em] uppercase hover:bg-terracotta/90 transition-all duration-300 active:scale-95"
              >
                View Artwork
              </a>
              <a
                href="#commissions"
                class="border-2 border-moss text-moss px-8 py-4 font-body text-xs font-bold tracking-[0.2em] uppercase hover:bg-moss hover:text-white transition-all duration-300 active:scale-95"
              >
                Commission a Piece
              </a>
            </div>
          </div>

          <!-- Portrait placeholder: spans 5 cols -->
          <div class="md:col-span-5 order-1 md:order-2">
            <div class="relative">
              <!-- Offset decorative square -->
              <div class="absolute -top-6 -right-6 w-full h-full bg-sand/30 z-0"></div>

              <!-- Portrait: CSS-art warm gradient placeholder -->
              <div
                class="relative z-10 w-full aspect-[3/4] overflow-hidden shadow-[20px_20px_50px_rgba(196,98,45,0.25)]"
                style="background: linear-gradient(145deg, #C4622D 0%, #E8A87C 40%, #d4845a 70%, #2D6B5E 100%);"
              >
                <!-- Layered abstract ceramic-inspired shapes -->
                <div class="absolute inset-0 flex flex-col items-center justify-center">
                  <!-- Vessel silhouette shape using CSS -->
                  <div class="relative">
                    <!-- Body of vessel -->
                    <div
                      class="w-32 h-48 rounded-[50%_50%_45%_45%/60%_60%_40%_40%] bg-parchment/25 shadow-inner"
                      style="box-shadow: inset 4px 8px 20px rgba(250,247,242,0.3), inset -4px -8px 20px rgba(0,0,0,0.2);"
                    ></div>
                    <!-- Neck of vessel -->
                    <div class="absolute -top-10 left-1/2 -translate-x-1/2 w-14 h-12 rounded-[50%_50%_0_0/60%_60%_0_0] bg-parchment/20"></div>
                    <!-- Rim -->
                    <div class="absolute -top-12 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-parchment/30"></div>
                  </div>
                </div>

                <!-- Grain texture for depth -->
                <div class="absolute inset-0 grain-texture opacity-20 mix-blend-overlay pointer-events-none"></div>

                <!-- Artist name watermark at bottom -->
                <div class="absolute bottom-6 left-0 right-0 text-center">
                  <p class="font-headline text-white/60 text-sm italic tracking-widest">Sofia Marin · Oaxaca</p>
                </div>
              </div>

              <!-- Small decorative moss square -->
              <div class="absolute -bottom-4 -left-4 w-16 h-16 bg-moss z-20"></div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- 2. ABOUT THE ARTIST                         -->
    <!-- ═══════════════════════════════════════════ -->
    <section class="py-28 bg-stone-50">
      <div class="max-w-screen-xl mx-auto px-8 md:px-16">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          <!-- Left: text -->
          <div>
            <p class="font-body text-xs text-terracotta tracking-[0.3em] uppercase mb-4">About the Artist</p>
            <h2 class="font-headline text-5xl md:text-6xl text-stone-800 leading-tight mb-6">
              Earth, Fire &amp;<br />
              <em class="text-terracotta">Intention</em>
            </h2>
            <div class="w-12 h-0.5 bg-terracotta mb-8"></div>

            <p class="font-body text-stone-600 leading-relaxed mb-5 text-base">
              Sofia Marin grew up in the dust-gold valleys of Oaxaca, where clay is not a material but a language. Taught by her grandmother to read soil before she could read words, she learned that the earth speaks — you only need to listen with your palms.
            </p>
            <p class="font-body text-stone-600 leading-relaxed mb-5 text-base">
              Over twelve years, she has developed a practice rooted in the ancient Zapotec traditions of the region — coil-built vessels, burnished surfaces, and open-fire techniques inherited through generations. Yet her forms are unmistakably her own: somewhere between relic and rupture, archaeological and alive.
            </p>
            <p class="font-body text-stone-600 leading-relaxed mb-8 text-base">
              Her studio sits on the edge of Monte Albán, where the wind carries the memory of ceremonies older than memory itself. Each piece she makes is a kind of offering — to the material, to the tradition, to the anonymous hands that came before.
            </p>

            <blockquote class="border-l-4 border-terracotta pl-6 font-headline text-xl text-terracotta italic leading-relaxed">
              "I don't make pots. I make places for memory to rest."
            </blockquote>
          </div>

          <!-- Right: stats + visual accent -->
          <div class="flex flex-col gap-10">
            <!-- Abstract decorative slab -->
            <div
              class="w-full h-56 relative overflow-hidden"
              style="background: linear-gradient(135deg, #E8A87C 0%, #C4622D 50%, #2D6B5E 100%);"
            >
              <div class="absolute inset-0 grain-texture opacity-20 pointer-events-none"></div>
              <div class="absolute bottom-6 left-6 right-6">
                <p class="font-headline text-white text-3xl italic">"The kiln is my collaborator, not my servant."</p>
              </div>
              <!-- Decorative circle -->
              <div class="absolute -top-12 -right-12 w-48 h-48 rounded-full border-4 border-white/20"></div>
            </div>

            <!-- Stats row -->
            <div class="grid grid-cols-3 divide-x divide-stone-200">
              <div class="flex flex-col items-center py-4 px-3 text-center">
                <span class="font-headline text-5xl text-terracotta leading-none mb-2">12</span>
                <span class="font-body text-xs text-stone-500 tracking-[0.2em] uppercase">Years</span>
              </div>
              <div class="flex flex-col items-center py-4 px-3 text-center">
                <span class="font-headline text-5xl text-terracotta leading-none mb-2">340+</span>
                <span class="font-body text-xs text-stone-500 tracking-[0.2em] uppercase">Pieces</span>
              </div>
              <div class="flex flex-col items-center py-4 px-3 text-center">
                <span class="font-headline text-5xl text-terracotta leading-none mb-2">23</span>
                <span class="font-body text-xs text-stone-500 tracking-[0.2em] uppercase">Exhibitions</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- 3. ARTWORK GRID                             -->
    <!-- ═══════════════════════════════════════════ -->
    <section id="artwork" class="py-28 bg-parchment">
      <div class="max-w-screen-xl mx-auto px-8 md:px-16">

        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <p class="font-body text-xs text-terracotta tracking-[0.3em] uppercase mb-3">Selected Works</p>
            <h2 class="font-headline text-5xl md:text-6xl text-stone-800 leading-tight">
              The Collection
            </h2>
          </div>
          <div class="flex gap-3">
            <button
              v-for="cat in categories"
              :key="cat"
              :class="[
                'font-body text-xs tracking-[0.15em] uppercase px-5 py-2.5 transition-all duration-200',
                activeCategory === cat
                  ? 'bg-terracotta text-white'
                  : 'border border-stone-300 text-stone-500 hover:border-terracotta hover:text-terracotta'
              ]"
              @click="activeCategory = cat"
            >
              {{ cat }}
            </button>
          </div>
        </div>

        <!-- Masonry-style staggered grid -->
        <div class="artwork-grid">
          <div
            v-for="work in filteredArtworks"
            :key="work.id"
            :class="['artwork-card group cursor-pointer', work.wide ? 'artwork-card--wide' : '']"
          >
            <!-- Gradient placeholder for artwork -->
            <div
              class="relative w-full overflow-hidden"
              :style="{ height: work.tall ? '480px' : '320px' }"
            >
              <div
                class="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                :style="{ background: work.gradient }"
              ></div>

              <!-- Grain overlay for texture -->
              <div class="absolute inset-0 grain-texture opacity-15 pointer-events-none mix-blend-overlay"></div>

              <!-- Abstract shape inside artwork -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div
                  class="opacity-30 group-hover:opacity-40 transition-opacity duration-500"
                  :style="work.shapeStyle"
                >
                  <div :class="work.shapeClass"></div>
                </div>
              </div>

              <!-- Category tag -->
              <div class="absolute top-4 left-4">
                <span class="font-body text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 bg-black/30 text-white backdrop-blur-sm">
                  {{ work.category }}
                </span>
              </div>

              <!-- Hover overlay with details -->
              <div class="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/60 transition-colors duration-500 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100">
                <p class="font-body text-xs text-sand/80 tracking-widest uppercase mb-1">{{ work.medium }}</p>
                <p class="font-headline text-2xl text-white leading-tight">{{ work.title }}</p>
              </div>
            </div>

            <!-- Card footer -->
            <div class="bg-white px-5 py-4 flex justify-between items-start border-b-2 border-b-transparent group-hover:border-b-terracotta transition-colors duration-300">
              <div>
                <h3 class="font-headline text-xl text-stone-800 leading-tight mb-0.5">{{ work.title }}</h3>
                <p class="font-body text-xs text-stone-400 tracking-wide">{{ work.year }} · {{ work.medium }}</p>
              </div>
              <div class="text-right">
                <p class="font-headline text-xl text-terracotta">{{ work.price }}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- 4. PROCESS / PHILOSOPHY                     -->
    <!-- ═══════════════════════════════════════════ -->
    <section class="py-28 bg-moss text-white relative overflow-hidden">
      <!-- Decorative background shape -->
      <div class="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-moss-dark/50 pointer-events-none"></div>
      <div class="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none"></div>

      <div class="relative z-10 max-w-screen-xl mx-auto px-8 md:px-16">
        <div class="text-center mb-20">
          <p class="font-body text-xs text-sand/70 tracking-[0.3em] uppercase mb-4">Practice &amp; Philosophy</p>
          <h2 class="font-headline text-5xl md:text-6xl text-white leading-tight">
            How She Works
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

          <!-- Column 1: From Clay to Form -->
          <div class="bg-moss-dark/50 border border-white/10 p-10 hover:border-sand/40 transition-colors duration-300 group">
            <div class="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
              ◯
            </div>
            <h3 class="font-headline text-2xl text-white mb-4">From Clay to Form</h3>
            <div class="w-8 h-0.5 bg-terracotta mb-5"></div>
            <p class="font-body text-white/70 text-sm leading-relaxed">
              Every piece begins with raw Oaxacan clay — dug, dried, and wedged by Sofia's own hands. She works with the material's memory, coaxing form rather than imposing it.
            </p>
          </div>

          <!-- Column 2: Fired by Tradition -->
          <div class="bg-moss-dark/50 border border-white/10 p-10 hover:border-sand/40 transition-colors duration-300 group md:translate-y-8">
            <div class="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
              △
            </div>
            <h3 class="font-headline text-2xl text-white mb-4">Fired by Tradition</h3>
            <div class="w-8 h-0.5 bg-terracotta mb-5"></div>
            <p class="font-body text-white/70 text-sm leading-relaxed">
              Sofia uses open-fire pit techniques descended from pre-colonial Zapotec ceramics — no electric kiln, no shortcuts. The fire determines the final surface, and she has learned to trust its decisions.
            </p>
          </div>

          <!-- Column 3: Made to Last -->
          <div class="bg-moss-dark/50 border border-white/10 p-10 hover:border-sand/40 transition-colors duration-300 group">
            <div class="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
              ◻
            </div>
            <h3 class="font-headline text-2xl text-white mb-4">Made to Last</h3>
            <div class="w-8 h-0.5 bg-terracotta mb-5"></div>
            <p class="font-body text-white/70 text-sm leading-relaxed">
              Sofia refuses to make anything ephemeral. Each piece is built to outlast its owner — functional enough for daily use, enduring enough to become an heirloom.
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- 5. EXHIBITIONS TIMELINE                     -->
    <!-- ═══════════════════════════════════════════ -->
    <section class="py-28 bg-parchment">
      <div class="max-w-screen-md mx-auto px-8 md:px-16">

        <div class="text-center mb-20">
          <p class="font-body text-xs text-terracotta tracking-[0.3em] uppercase mb-4">Selected Shows</p>
          <h2 class="font-headline text-5xl md:text-6xl text-stone-800 leading-tight">
            Exhibitions
          </h2>
          <div class="w-16 h-0.5 bg-terracotta mx-auto mt-6"></div>
        </div>

        <!-- Timeline -->
        <div class="relative">
          <!-- Centre line -->
          <div class="absolute left-1/2 top-0 bottom-0 w-px bg-stone-200 hidden md:block -translate-x-1/2"></div>

          <div
            v-for="(exhibition, index) in exhibitions"
            :key="exhibition.id"
            :class="[
              'relative grid grid-cols-1 md:grid-cols-2 gap-4 mb-16 last:mb-0',
              index % 2 === 0 ? 'md:text-right' : ''
            ]"
          >
            <!-- Content for even entries (left side) -->
            <div
              v-if="index % 2 === 0"
              class="md:pr-12"
            >
              <span class="font-headline text-4xl text-terracotta/30 leading-none block mb-1">{{ exhibition.year }}</span>
              <h3 class="font-headline text-2xl text-stone-800 leading-tight mb-1">{{ exhibition.name }}</h3>
              <p class="font-body text-sm text-moss font-semibold tracking-wide mb-1">{{ exhibition.gallery }}</p>
              <p class="font-body text-xs text-stone-400 tracking-widest uppercase">{{ exhibition.city }}</p>
            </div>

            <!-- Empty spacer for even entries (right side) -->
            <div v-if="index % 2 === 0" class="hidden md:block">
              <!-- Centre dot -->
              <div class="absolute left-1/2 top-3 w-3 h-3 rounded-full bg-terracotta -translate-x-1/2 ring-4 ring-parchment hidden md:block"></div>
            </div>

            <!-- Empty spacer for odd entries (left side) -->
            <div v-if="index % 2 !== 0" class="hidden md:block">
              <!-- Centre dot -->
              <div class="absolute left-1/2 top-3 w-3 h-3 rounded-full bg-terracotta -translate-x-1/2 ring-4 ring-parchment hidden md:block"></div>
            </div>

            <!-- Content for odd entries (right side) -->
            <div
              v-if="index % 2 !== 0"
              class="md:pl-12"
            >
              <span class="font-headline text-4xl text-terracotta/30 leading-none block mb-1">{{ exhibition.year }}</span>
              <h3 class="font-headline text-2xl text-stone-800 leading-tight mb-1">{{ exhibition.name }}</h3>
              <p class="font-body text-sm text-moss font-semibold tracking-wide mb-1">{{ exhibition.gallery }}</p>
              <p class="font-body text-xs text-stone-400 tracking-widest uppercase">{{ exhibition.city }}</p>
            </div>

            <!-- Mobile: left-aligned dot -->
            <div class="md:hidden absolute -left-2 top-3 w-3 h-3 rounded-full bg-terracotta ring-4 ring-parchment"></div>
          </div>
        </div>

      </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- 6. COMMISSIONS CTA                          -->
    <!-- ═══════════════════════════════════════════ -->
    <section id="commissions" class="py-32 bg-terracotta relative overflow-hidden">
      <!-- Grain texture for richness -->
      <div class="absolute inset-0 grain-texture opacity-20 pointer-events-none"></div>

      <!-- Large decorative circle -->
      <div class="absolute -right-32 -bottom-32 w-[500px] h-[500px] rounded-full border border-white/10 pointer-events-none"></div>
      <div class="absolute -left-20 -top-20 w-72 h-72 rounded-full border border-white/10 pointer-events-none"></div>

      <div class="relative z-10 max-w-3xl mx-auto px-8 text-center">
        <p class="font-body text-xs text-sand/80 tracking-[0.3em] uppercase mb-6">
          One-of-a-Kind, Made for You
        </p>
        <h2 class="font-headline text-5xl md:text-7xl text-white leading-tight mb-6">
          Commission<br />
          <em>a Piece</em>
        </h2>
        <div class="w-16 h-0.5 bg-white/40 mx-auto mb-8"></div>
        <p class="font-body text-white/80 text-lg leading-relaxed max-w-xl mx-auto mb-12">
          Sofia accepts a limited number of commissions each season. Each work is conceived in conversation — your story, shaped into clay, fired in the Oaxacan tradition.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:sofia@terracer.mx"
            class="bg-moss text-white px-10 py-5 font-body text-xs font-bold tracking-[0.2em] uppercase hover:bg-moss-dark transition-all duration-300 active:scale-95 inline-block"
          >
            Begin a Commission
          </a>
          <a
            href="#artwork"
            class="border-2 border-white/60 text-white px-10 py-5 font-body text-xs font-bold tracking-[0.2em] uppercase hover:bg-white/10 transition-all duration-300 active:scale-95 inline-block"
          >
            Explore Existing Work
          </a>
        </div>

        <p class="font-body text-xs text-white/50 mt-8 tracking-wide">
          Commissions currently open · 4–8 week lead time · Ships worldwide
        </p>
      </div>
    </section>

  </main>

  <AppFooter />
</template>

<script setup>
import { ref, computed } from 'vue'
import AppNav from '@/components/AppNav.vue'
import AppFooter from '@/components/AppFooter.vue'

// ─── Category filter ──────────────────────────────
const categories = ['All', 'Vessels', 'Sculpture', 'Functional', 'Installation']
const activeCategory = ref('All')

// ─── Artwork data ─────────────────────────────────
const artworks = [
  {
    id: 1,
    title: 'Memoria I',
    year: '2024',
    medium: 'Coil-built stoneware',
    category: 'Vessels',
    price: '$1,200',
    wide: false,
    tall: true,
    gradient: 'linear-gradient(145deg, #C4622D 0%, #8B3E1A 60%, #2D6B5E 100%)',
    shapeClass: 'w-24 h-36 rounded-[50%_50%_45%_45%/60%_60%_40%_40%] border-2 border-white/40',
    shapeStyle: {},
  },
  {
    id: 2,
    title: 'Raíz Negra',
    year: '2024',
    medium: 'Open-fire burnished clay',
    category: 'Sculpture',
    price: '$2,800',
    wide: true,
    tall: false,
    gradient: 'linear-gradient(110deg, #1f1008 0%, #3d1f0a 40%, #C4622D 100%)',
    shapeClass: 'w-40 h-24 rounded-full border border-white/20',
    shapeStyle: {},
  },
  {
    id: 3,
    title: 'Ceniza',
    year: '2023',
    medium: 'Pit-fired earthenware',
    category: 'Vessels',
    price: '$640',
    wide: false,
    tall: false,
    gradient: 'linear-gradient(160deg, #9B8B7A 0%, #5a4a3b 50%, #E8A87C 100%)',
    shapeClass: 'w-20 h-28 rounded-[40%_40%_50%_50%/50%_50%_60%_60%] border-2 border-white/30',
    shapeStyle: {},
  },
  {
    id: 4,
    title: 'Agua Dormida',
    year: '2023',
    medium: 'Slab-built porcelain',
    category: 'Functional',
    price: '$380',
    wide: false,
    tall: true,
    gradient: 'linear-gradient(135deg, #2D6B5E 0%, #1f4a41 50%, #4a8a7a 100%)',
    shapeClass: 'w-28 h-20 rounded-full border-2 border-white/25',
    shapeStyle: {},
  },
  {
    id: 5,
    title: 'Tierra Alta',
    year: '2023',
    medium: 'Coil-built stoneware, iron oxide',
    category: 'Sculpture',
    price: '$3,400',
    wide: true,
    tall: false,
    gradient: 'linear-gradient(120deg, #C4622D 0%, #7a3010 35%, #E8A87C 70%, #C4622D 100%)',
    shapeClass: 'w-16 h-48 bg-white/10 rounded-sm',
    shapeStyle: {},
  },
  {
    id: 6,
    title: 'Ritual de Lluvia',
    year: '2022',
    medium: 'Wheel-thrown stoneware',
    category: 'Functional',
    price: '$290',
    wide: false,
    tall: false,
    gradient: 'linear-gradient(150deg, #4a6fa5 0%, #2D6B5E 50%, #1f4a41 100%)',
    shapeClass: 'w-18 h-24 rounded-[30%_30%_50%_50%/40%_40%_60%_60%] border border-white/20',
    shapeStyle: {},
  },
  {
    id: 7,
    title: 'Fragmento',
    year: '2022',
    medium: 'Raku-fired stoneware',
    category: 'Sculpture',
    price: '$1,900',
    wide: false,
    tall: true,
    gradient: 'linear-gradient(155deg, #8B7355 0%, #5a3e28 40%, #C4622D 100%)',
    shapeClass: 'w-32 h-20 border-2 border-white/30 rotate-12',
    shapeStyle: {},
  },
  {
    id: 8,
    title: 'Eco',
    year: '2022',
    medium: 'Pit-fired earthenware',
    category: 'Vessels',
    price: '$520',
    wide: false,
    tall: false,
    gradient: 'linear-gradient(130deg, #E8A87C 0%, #C4622D 50%, #8B3E1A 100%)',
    shapeClass: 'w-20 h-32 rounded-full border-2 border-white/20',
    shapeStyle: {},
  },
  {
    id: 9,
    title: 'Montaña Interior',
    year: '2021',
    medium: 'Coil-built, natural slip glaze',
    category: 'Installation',
    price: 'NFS',
    wide: true,
    tall: false,
    gradient: 'linear-gradient(170deg, #2D6B5E 0%, #C4622D 40%, #E8A87C 70%, #1f4a41 100%)',
    shapeClass: 'w-48 h-16 border border-white/20',
    shapeStyle: {},
  },
  {
    id: 10,
    title: 'Vasija del Viento',
    year: '2021',
    medium: 'Wheel-thrown, wood ash glaze',
    category: 'Functional',
    price: '$450',
    wide: false,
    tall: true,
    gradient: 'linear-gradient(140deg, #d4c4b0 0%, #9B8B7A 50%, #C4622D 100%)',
    shapeClass: 'w-20 h-36 rounded-[50%_50%_45%_45%/60%_60%_40%_40%] border border-white/25',
    shapeStyle: {},
  },
  {
    id: 11,
    title: 'Umbral',
    year: '2020',
    medium: 'Slab-built stoneware',
    category: 'Sculpture',
    price: '$2,100',
    wide: false,
    tall: false,
    gradient: 'linear-gradient(125deg, #1a1a1a 0%, #3d2b1a 40%, #C4622D 100%)',
    shapeClass: 'w-36 h-24 border-2 border-white/20 rotate-6',
    shapeStyle: {},
  },
  {
    id: 12,
    title: 'Sal de Mar',
    year: '2020',
    medium: 'Coil-built, sea mineral glaze',
    category: 'Vessels',
    price: '$780',
    wide: false,
    tall: false,
    gradient: 'linear-gradient(160deg, #4a8a7a 0%, #2D6B5E 40%, #1f4a41 100%)',
    shapeClass: 'w-24 h-30 rounded-[45%_45%_50%_50%/55%_55%_60%_60%] border-2 border-white/30',
    shapeStyle: {},
  },
]

const filteredArtworks = computed(() => {
  if (activeCategory.value === 'All') return artworks
  return artworks.filter(w => w.category === activeCategory.value)
})

// ─── Exhibitions data ─────────────────────────────
const exhibitions = [
  {
    id: 1,
    year: '2024',
    name: 'Tierra Viva: New Voices in Oaxacan Craft',
    gallery: 'MACO — Museo de Arte Contemporáneo de Oaxaca',
    city: 'Oaxaca, Mexico',
  },
  {
    id: 2,
    year: '2023',
    name: 'Fired & Formed: Contemporary Ceramic Dialogues',
    gallery: 'Noguchi Museum',
    city: 'New York, USA',
  },
  {
    id: 3,
    year: '2022',
    name: 'Raíces / Roots',
    gallery: 'Museo Nacional de Antropología',
    city: 'Mexico City, Mexico',
  },
  {
    id: 4,
    year: '2021',
    name: 'Earthborn',
    gallery: 'Victoria &amp; Albert Museum',
    city: 'London, UK',
  },
  {
    id: 5,
    year: '2019',
    name: 'Manos / Hands: Solo Exhibition',
    gallery: 'Centro de las Artes de San Agustín',
    city: 'San Agustín Etla, Mexico',
  },
]
</script>

<style scoped>
/* ─── Masonry-style artwork grid ─────────────────── */
.artwork-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .artwork-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .artwork-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .artwork-card--wide {
    grid-column: span 2;
  }
}

/* ─── Grain texture (reuse from global, scoped fallback) */
.grain-texture {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 200px 200px;
}
</style>
