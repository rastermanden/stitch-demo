<template>
  <AppNav />

  <main class="pt-[65px]">

    <!-- ─────────────────────────────────────────── -->
    <!-- 1. Hero Section                             -->
    <!-- ─────────────────────────────────────────── -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <!-- Background image -->
      <img
        src="/images/hero-bg.jpg"
        alt="Terra at the wheel"
        class="absolute inset-0 w-full h-full object-cover bg-stone-100"
      />
      <!-- Dark overlay -->
      <div class="absolute inset-0 bg-black/40"></div>

      <!-- Centered text -->
      <div class="relative z-10 text-center px-8">
        <p class="font-body text-sm text-sand tracking-widest uppercase mb-6">
          The Artist Behind the Clay
        </p>
        <h1 class="font-headline text-8xl text-white leading-none mb-6">
          I Am Terra
        </h1>
        <p class="font-body text-xl text-sand/80">
          Two decades of intention, one bowl at a time.
        </p>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 2. Stats Row                                -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-terracotta py-12">
      <div class="max-w-5xl mx-auto px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20">
          <!-- 20 Years -->
          <div class="flex flex-col items-center justify-center py-8 md:py-0 text-center px-8">
            <span class="font-headline text-5xl text-white leading-none mb-2">20</span>
            <span class="font-body text-sm text-sand/80 tracking-widest uppercase">Years at the Wheel</span>
          </div>
          <!-- 500+ -->
          <div class="flex flex-col items-center justify-center py-8 md:py-0 text-center px-8">
            <span class="font-headline text-5xl text-white leading-none mb-2">500+</span>
            <span class="font-body text-sm text-sand/80 tracking-widest uppercase">Unique Pieces</span>
          </div>
          <!-- 1 -->
          <div class="flex flex-col items-center justify-center py-8 md:py-0 text-center px-8">
            <span class="font-headline text-5xl text-white leading-none mb-2">1</span>
            <span class="font-body text-sm text-sand/80 tracking-widest uppercase">Studio. No Factory.</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 3. Story Section                            -->
    <!-- ─────────────────────────────────────────── -->
    <section class="py-24 overflow-hidden">
      <div class="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <!-- Left: portrait with offset background -->
        <div class="relative">
          <!-- Offset sand square behind image -->
          <div class="absolute -z-10 top-8 -left-8 w-full h-full bg-sand/20"></div>
          <img
            src="/images/about-portrait.jpg"
            alt="Terra — portrait"
            class="w-full aspect-square object-cover bg-stone-100 border-4 border-terracotta"
          />
        </div>

        <!-- Right: story text -->
        <div>
          <p class="font-body text-sm text-terracotta tracking-widest uppercase mb-4">My Story</p>
          <h2 class="font-headline text-5xl text-stone-800 mb-6 leading-tight">
            Where Clay Meets Intention
          </h2>
          <p class="font-body text-stone-600 leading-relaxed mb-4">
            I started throwing pots in my mother's backyard when I was nineteen. There was no plan — just clay, water, and an insistence on making something that felt real. Over twenty years later, that same insistence drives every piece I make.
          </p>
          <p class="font-body text-stone-600 leading-relaxed mb-4">
            My studio is a converted garage in the hill country of Texas. No team, no factory floor — just me, a wheel I've had for fifteen years, and kilns that have fired thousands of pieces. Every bowl, vase, and mug leaves with the fingerprints of that process.
          </p>
          <p class="font-body text-stone-600 leading-relaxed mb-8">
            I sell because I believe functional art should live in homes, not galleries. I want my work on your table, holding your morning coffee, carrying the weight of an ordinary Tuesday.
          </p>
          <blockquote class="border-l-4 border-terracotta pl-6 font-headline text-2xl text-terracotta italic">
            Every bowl holds the memory of my hands.
          </blockquote>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 4. Process Section                          -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-stone-50 py-24">
      <div class="max-w-6xl mx-auto px-8">
        <!-- Section header -->
        <div class="mb-16 text-center">
          <p class="font-body text-sm text-terracotta tracking-widest uppercase mb-3">How It's Made</p>
          <h2 class="font-headline text-4xl text-stone-800">The Process</h2>
        </div>

        <!-- 4-col step grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Step 1: Wedging -->
          <div class="flex flex-col">
            <div class="aspect-square overflow-hidden mb-4 bg-stone-100">
              <img
                src="/images/process-wedging.jpg"
                alt="Wedging clay"
                class="w-full h-full object-cover"
              />
            </div>
            <span class="material-symbols-outlined text-terracotta text-2xl mb-2">auto_fix_normal</span>
            <p class="font-headline text-lg text-terracotta mb-1">01</p>
            <h3 class="font-body font-semibold text-stone-800 mb-1">Wedging</h3>
            <p class="font-body text-stone-500 text-sm leading-relaxed">Kneading out air and aligning the clay's particles for consistency.</p>
          </div>

          <!-- Step 2: Throwing -->
          <div class="flex flex-col">
            <div class="aspect-square overflow-hidden mb-4 bg-stone-100">
              <img
                src="/images/process-throwing.jpg"
                alt="Throwing on the wheel"
                class="w-full h-full object-cover"
              />
            </div>
            <span class="material-symbols-outlined text-terracotta text-2xl mb-2">rotate_right</span>
            <p class="font-headline text-lg text-terracotta mb-1">02</p>
            <h3 class="font-body font-semibold text-stone-800 mb-1">Throwing</h3>
            <p class="font-body text-stone-500 text-sm leading-relaxed">Shaping the form on the wheel — each piece unique, responsive to the hands.</p>
          </div>

          <!-- Step 3: Bisque Firing -->
          <div class="flex flex-col">
            <div class="aspect-square overflow-hidden mb-4 bg-stone-100">
              <img
                src="/images/process-bisque.jpg"
                alt="Bisque firing in kiln"
                class="w-full h-full object-cover"
              />
            </div>
            <span class="material-symbols-outlined text-terracotta text-2xl mb-2">local_fire_department</span>
            <p class="font-headline text-lg text-terracotta mb-1">03</p>
            <h3 class="font-body font-semibold text-stone-800 mb-1">Bisque Firing</h3>
            <p class="font-body text-stone-500 text-sm leading-relaxed">The first kiln firing hardens the clay and prepares the surface for glaze.</p>
          </div>

          <!-- Step 4: Glazing -->
          <div class="flex flex-col">
            <div class="aspect-square overflow-hidden mb-4 bg-stone-100">
              <img
                src="/images/process-glazing.jpg"
                alt="Applying glaze"
                class="w-full h-full object-cover"
              />
            </div>
            <span class="material-symbols-outlined text-terracotta text-2xl mb-2">palette</span>
            <p class="font-headline text-lg text-terracotta mb-1">04</p>
            <h3 class="font-body font-semibold text-stone-800 mb-1">Glazing</h3>
            <p class="font-body text-stone-500 text-sm leading-relaxed">Hand-applied mineral glazes, fired to glass in the final kiln.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 5. Values Section                           -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-sand/30 py-24">
      <div class="max-w-6xl mx-auto px-8">
        <!-- Section header -->
        <div class="mb-16 text-center">
          <p class="font-body text-sm text-terracotta tracking-widest uppercase mb-3">Principles</p>
          <h2 class="font-headline text-4xl text-stone-800">What I Believe In</h2>
        </div>

        <!-- 3-col card grid with stagger -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <!-- Small Batch -->
          <div class="bg-parchment rounded border border-stone-200 p-8">
            <span class="material-symbols-outlined text-terracotta text-4xl mb-4 block">deployed_code</span>
            <h3 class="font-headline text-2xl text-stone-800 mb-3">Small Batch</h3>
            <p class="font-body text-stone-600 text-sm leading-relaxed">
              Every firing is limited in size. I'd rather make fewer pieces that carry weight than flood the market with forgettable objects.
            </p>
          </div>

          <!-- Sustainable Materials — staggered up -->
          <div class="bg-parchment rounded border border-stone-200 p-8 md:-translate-y-8">
            <span class="material-symbols-outlined text-terracotta text-4xl mb-4 block">eco</span>
            <h3 class="font-headline text-2xl text-stone-800 mb-3">Sustainable Materials</h3>
            <p class="font-body text-stone-600 text-sm leading-relaxed">
              I source local clays and mineral glazes wherever possible, minimizing the distance raw materials travel before they reach my wheel.
            </p>
          </div>

          <!-- Unique Pieces Only -->
          <div class="bg-parchment rounded border border-stone-200 p-8">
            <span class="material-symbols-outlined text-terracotta text-4xl mb-4 block">fingerprint</span>
            <h3 class="font-headline text-2xl text-stone-800 mb-3">Unique Pieces Only</h3>
            <p class="font-body text-stone-600 text-sm leading-relaxed">
              No two pieces are identical. When yours is gone from the shelf, it's gone — and something entirely different will take its place.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 6. CTA Section                              -->
    <!-- ─────────────────────────────────────────── -->
    <section class="py-24 text-center bg-parchment">
      <div class="max-w-3xl mx-auto px-8">
        <h2 class="font-headline text-5xl text-stone-800 mb-4 leading-tight">
          Bring the Soul of the Studio Into Your Home
        </h2>
        <p class="font-body text-stone-500 mb-8 text-lg">
          Each piece ships directly from my studio, wrapped by hand.
        </p>
        <a
          href="/shop"
          class="inline-block bg-terracotta text-white px-10 py-4 font-body text-sm tracking-widest uppercase hover:bg-terracotta/90 transition-colors duration-300"
        >Explore My Collection</a>
      </div>
    </section>

  </main>

  <AppFooter />
</template>

<script setup>
import AppNav from '@/components/AppNav.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>
