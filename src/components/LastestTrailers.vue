<template>
  <section class="bg-primary-light dark:bg-primary-dark">
    <div class="container mx-auto">
      <div class="flex items-center gap-3 my-4">
        <h2 class="text-black dark:text-white text-2xl font-bold">
          最新預告片
        </h2>

        <!-- 篩選標籤 -->
        <div
          class="relative flex rounded-full border border-[#97FFFF] bg-transparent text-black dark:text-white"
        >
          <!-- 滑動特效 -->
          <div
            class="slider-bg absolute top-0 left-0 bg-[linear-gradient(to_bottom,rgba(127,255,212,0.8),rgba(0,0,0,0.2))] rounded-full transition-all duration-300 ease-in-out"
            :style="{
              left: `${activeIndex * 20}%`,
              width: '20%',
              height: '100%',
            }"
          ></div>
          <button
            v-for="(tab, index) in tabs"
            :key="index"
            @click="setActiveTab(index)"
            class="flex-1 shrink-0 whitespace-nowrap min-w-[80px] text-center relative z-10 px-3 py-2 rounded-full transition-colors duration-300 cursor-pointer"
          >
            {{ tab }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
const tabs = ["熱門", "串流", "電視播出", "可供租借", "劇院上映"];
const activeIndex = ref(0);

const setActiveTab = (index: number) => {
  activeIndex.value = index;
};
</script>

<style scoped lang="scss"></style>
