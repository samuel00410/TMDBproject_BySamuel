<template>
  <div
    class="min-h-screen bg-slate-50 dark:bg-neutral-950 transition-colors duration-300 ease-in-out"
  >
    <Header />
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { useDarkMode } from "./composables/useDarkMode";
import { onMounted } from "vue";
import Header from "./components/Header.vue";

const { initTheme } = useDarkMode();

onMounted(() => {
  initTheme();
});
</script>

<style scoped lang="scss"></style>
