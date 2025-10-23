<template>
  <button
    @click="toggleDarkMode"
    class="relative inline-flex h-9 w-9 select-none items-center justify-center rounded-full border border-gray-200/70 dark:border-white/15 bg-white/70 dark:bg-black/30 hover:bg-white/90 dark:hover:bg-white/10 transition-colors duration-200"
  >
    <!-- 太陽 -->
    <span
      class="absolute inset-0 grid place-items-center transition-all duration-300"
      :class="
        isDark
          ? 'opacity-0 scale-75 rotate-90'
          : 'opacity-100 scale-100 rotate-0'
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
        class="text-amber-500"
      >
        <path
          d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zm10.48 14.32l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM12 4V1h-0v3h0zm0 19v-3h0v3h0zM4 12H1v0h3v0zm19 0h-3v0h3v0zM6.76 19.16l-1.42 1.42-1.79-1.8 1.41-1.41 1.8 1.79zM19.16 6.76l1.42-1.42 1.8 1.79-1.41 1.41-1.81-1.78zM12 8a4 4 0 104 4 4 4 0 00-4-4z"
        />
      </svg>
    </span>

    <!-- 月亮 -->
    <span
      class="absolute inset-0 grid place-items-center transition-all duration-300"
      :class="
        isDark
          ? 'opacity-100 scale-100 rotate-0'
          : 'opacity-0 scale-75 -rotate-90'
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
        class="text-sky-300"
      >
        <path d="M21.64 13.02A9 9 0 1111 2.36 7 7 0 0021.64 13.02z" />
      </svg>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useDarkMode } from "../composables/useDarkMode";

const { isDark, toggleDarkMode } = useDarkMode();
</script>

<style scoped lang="scss"></style>
