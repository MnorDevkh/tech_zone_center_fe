<script setup lang="ts">
import Navigation from './components/Navigation.vue';
</script>

<template>
  <div id="app">
    <Navigation />
    <router-view />
  </div>
</template>

<style>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
