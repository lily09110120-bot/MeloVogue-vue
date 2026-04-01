<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col pt-[4.5rem]">
    <Navbar />
    <RouterView />
    <Footer />
  </div>
</template>
