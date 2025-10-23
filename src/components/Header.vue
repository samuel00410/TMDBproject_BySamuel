<template>
  <header
    class="bg-white dark:bg-neutral-900 shadow-md text-xl transition-colors duration-300 ease-in-out"
  >
    <div class="content container mx-auto py-4 flex items-center">
      <!-- Logo -->
      <div>
        <img alt="TMDB Logo" />
      </div>
      <div class="content flex justify-between flex-1 px-12">
        <!-- 導覽連結 -->
        <nav class="ml-4 flex gap-4">
          <router-link to="/">首頁</router-link>
          <router-link to="/movie">電影</router-link>
          <router-link to="/tv">影集</router-link>
        </nav>

        <!-- 右邊會員資訊 -->
        <div class="flex gap-4">
          <button
            class="bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 rounded-md px-2 py-1"
          >
            ZH
          </button>
          <span @click="toLogin" class="right-box cursor-pointer">登入</span>
          <span @click="toRegister" class="right-box cursor-pointer">註冊</span>
          <span class="right-box">搜尋</span>
          <ThemeToggle />
        </div>
      </div>
    </div>
    <Search />
  </header>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useDarkMode } from "../composables/useDarkMode";
import { onMounted, computed } from "vue";
import Search from "../components/Search.vue";
import ThemeToggle from "./ThemeToggle.vue";

const { initTheme } = useDarkMode();
const router = useRouter();

const toLogin = () => {
  router.push("/login");
};

const toRegister = () => {
  router.push("/register");
};
</script>

<style scoped lang="scss">
nav {
  a {
    color: #374151;
    text-decoration: none;

    &:hover {
      color: #3b82f6;
    }

    &.router-link-active {
      font-weight: bold;
      border-bottom: 2px solid #3b82f6;
      padding-bottom: 0.25rem;
    }
  }
}

:global(.dark) nav {
  a {
    color: #d1d5db;

    &:hover {
      color: #3b82f6;
    }

    &.router-link-active {
      font-weight: bold;
      border-bottom: 2px solid #3b82f6;
      padding-bottom: 0.25rem;
    }
  }
}

.right-box {
  color: #374151;
}
</style>
