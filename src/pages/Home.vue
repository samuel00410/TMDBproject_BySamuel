<template>
  <div>
    <Trending />
  </div>
</template>

<script setup lang="ts">
import Trending from "../components/Trending.vue";

const apiKey = import.meta.env.VITE_TMDB_API_KEY;
</script>

<style scoped></style>
