<template>
  <footer class="bg-stone-800 text-white py-12">
    <div class="max-w-7xl mx-auto px-8">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <!-- Logo -->
        <RouterLink to="/" class="font-headline text-xl text-terracotta">
          Terra Ceramics
        </RouterLink>

        <!-- Nav links (center) -->
        <nav class="flex flex-wrap gap-8">
          <RouterLink
            to="/shop"
            class="font-body text-sm text-stone-300 hover:text-sand transition-colors duration-300"
          >Shop</RouterLink>
          <RouterLink
            to="/artist"
            class="font-body text-sm text-stone-300 hover:text-sand transition-colors duration-300"
          >Artist</RouterLink>
          <RouterLink
            to="/about"
            class="font-body text-sm text-stone-300 hover:text-sand transition-colors duration-300"
          >Story</RouterLink>
          <RouterLink
            to="/workshop"
            class="font-body text-sm text-stone-300 hover:text-sand transition-colors duration-300"
          >Workshop</RouterLink>
        </nav>

        <!-- Copyright (right) -->
        <p class="font-body text-xs text-stone-500 tracking-widest">
          © {{ new Date().getFullYear() }} Terra Ceramics
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
