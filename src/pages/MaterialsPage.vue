<template>
  <AppNav />

  <main class="pt-[65px]">

    <!-- ─────────────────────────────────────────── -->
    <!-- 1. Hero Banner                              -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-parchment py-20 border-b border-stone-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="font-body text-xs text-terracotta tracking-widest uppercase mb-5">
          Terra Ceramics
        </p>
        <h1 class="font-headline italic text-6xl md:text-7xl text-stone-800 leading-tight mb-5">
          The Clay &amp; Glaze Guide
        </h1>
        <p class="font-body text-stone-600 text-lg leading-relaxed max-w-2xl mb-10">
          Every material tells a story. Understand the character of each clay body and glaze before you begin.
        </p>
        <hr class="border-stone-300" />
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 2. Tab Switcher                             -->
    <!-- ─────────────────────────────────────────── -->
    <div class="sticky top-[65px] z-10 bg-parchment border-b border-stone-200 py-4">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-3">
        <button
          @click="activeTab = 'clay'"
          :class="activeTab === 'clay'
            ? 'bg-moss text-parchment'
            : 'bg-parchment text-stone-600 hover:text-moss border border-stone-200'"
          class="font-body text-sm tracking-wide px-6 py-2.5 rounded transition-colors duration-200"
        >
          Clay Bodies
        </button>
        <button
          @click="activeTab = 'glaze'"
          :class="activeTab === 'glaze'
            ? 'bg-moss text-parchment'
            : 'bg-parchment text-stone-600 hover:text-moss border border-stone-200'"
          class="font-body text-sm tracking-wide px-6 py-2.5 rounded transition-colors duration-200"
        >
          Glazes
        </button>
      </div>
    </div>

    <!-- ─────────────────────────────────────────── -->
    <!-- 3. Card Grid                                -->
    <!-- ─────────────────────────────────────────── -->
    <section class="py-16 bg-stone-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <article
            v-for="material in materials"
            :key="material.id"
            class="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col"
          >
            <!-- Header accent strip -->
            <div
              :class="activeTab === 'clay' ? 'bg-terracotta' : 'bg-moss'"
              class="h-1 w-full flex-shrink-0"
            ></div>

            <div class="p-6 flex flex-col flex-1">
              <!-- Name -->
              <h2 class="font-headline text-xl text-stone-800 mb-3 leading-snug">
                {{ material.name }}
              </h2>

              <!-- Firing badge -->
              <div class="mb-4">
                <span
                  v-if="activeTab === 'clay'"
                  class="inline-block bg-terracotta/10 text-terracotta text-xs font-body rounded-full px-3 py-1"
                >
                  {{ material.firingTemp }}
                </span>
                <template v-else>
                  <span class="inline-block bg-moss/10 text-moss text-xs font-body rounded-full px-3 py-1 mr-2">
                    {{ material.firingRange }}
                  </span>
                  <span class="inline-block bg-moss/10 text-moss text-xs font-body rounded-full px-3 py-1">
                    {{ material.finish }}
                  </span>
                </template>
              </div>

              <!-- Description -->
              <p class="font-body text-sm text-stone-600 leading-relaxed mb-4">
                {{ material.description }}
              </p>

              <!-- Divider -->
              <hr class="border-stone-100 mb-4" />

              <!-- Strengths -->
              <div class="mb-4">
                <p class="font-body font-semibold text-moss text-sm mb-2">Strengths</p>
                <ul class="space-y-1.5">
                  <li
                    v-for="(strength, i) in material.strengths"
                    :key="i"
                    class="font-body text-sm text-stone-700 flex gap-2"
                  >
                    <span class="text-moss flex-shrink-0 leading-relaxed">✓</span>
                    <span class="leading-relaxed">{{ strength }}</span>
                  </li>
                </ul>
              </div>

              <!-- Weaknesses -->
              <div>
                <p class="font-body font-semibold text-terracotta text-sm mb-2">Weaknesses</p>
                <ul class="space-y-1.5">
                  <li
                    v-for="(weakness, i) in material.weaknesses"
                    :key="i"
                    class="font-body text-sm text-stone-700 flex gap-2"
                  >
                    <span class="text-terracotta flex-shrink-0 leading-relaxed">×</span>
                    <span class="leading-relaxed">{{ weakness }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </article>

        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 4. Tip Callout                              -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-stone-50 pb-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-moss/10 border border-moss/20 rounded-lg p-6 flex gap-4 items-start">
          <span class="material-symbols-outlined text-moss text-2xl flex-shrink-0 mt-0.5">lightbulb</span>
          <p class="font-body text-stone-700 text-sm leading-relaxed">
            <span v-if="activeTab === 'clay'">
              Choosing between clay bodies? Consider your firing temperature range and the level of surface detail you want to achieve.
            </span>
            <span v-else>
              New to glazing? Start with a transparent or celadon — they're forgiving and reveal the beauty of the clay beneath.
            </span>
          </p>
        </div>
      </div>
    </section>

  </main>

  <AppFooter />
</template>

<script setup>
import AppNav from '@/components/AppNav.vue'
import AppFooter from '@/components/AppFooter.vue'
import { ref, computed } from 'vue'
import { clayTypes, glazeTypes } from '@/data/materials.js'

const activeTab = ref('clay')

const materials = computed(() =>
  activeTab.value === 'clay' ? clayTypes : glazeTypes
)
</script>
