<template>
  <section
    class="trending_container bg-primary-light dark:bg-primary-dark p-4 rounded-lg"
  >
    <div class="container mx-auto">
      <div class="flex items-center gap-3 mb-4">
        <h2 class="text-black dark:text-white text-2xl font-bold">趨勢</h2>
        <div
          class="relative flex rounded-full bg-slate-200 dark:bg-neutral-800"
        >
          <!-- 動態背景滑塊 -->
          <div
            class="absolute top-0 left-0 bg-[#032541] rounded-full transition-all duration-300 ease-in-out"
            :style="{
              width: '50%',
              left: activeTab === 'day' ? '0%' : '50%',
              height: '100%',
            }"
          ></div>

          <button
            @click="switchTab('day')"
            class="relative z-10 px-4 py-2 rounded-full transition-colors duration-300 cursor-pointer"
            :class="
              activeTab === 'day'
                ? 'text-[#1ed5a9]'
                : 'text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300'
            "
          >
            今日
          </button>
          <button
            @click="switchTab('week')"
            class="relative z-10 px-4 py-2 rounded-full transition-colors duration-300 cursor-pointer"
            :class="
              activeTab === 'week'
                ? 'text-[#1ed5a9]'
                : 'text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300'
            "
          >
            本週
          </button>
        </div>
      </div>
      <!-- 卡片區域(滑動軌道) -->
      <div class="trending_scroller snap-x snap-mandatory">
        <Transition name="fade" mode="out-in">
          <div :key="activeTab" class="scroller_box inline-flex gap-6">
            <!-- 用兩份清單做無縫循環 -->
            <template v-for="n in 2" :key="n">
              <div v-for="item in items" :key="`${n}-${item.id}`">
                <div
                  class="w-[180px] h-[270px] rounded-xl overflow-hidden bg-slate-200/60 dark:bg-neutral-800 group relative"
                >
                  <img
                    :src="posterOf(item, 'w220_and_h330_face')"
                    class="w-full h-full object-cover block rounded-none group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </template>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { fetchTrending } from "../servieces/trending";
import { imgUrl, posterOf } from "../utils/img";

const activeTab = ref<"day" | "week">("day");
const items = ref<any[]>([]);

const switchTab = async (tab: "day" | "week") => {
  if (activeTab.value === tab) return;
  const data = await fetchTrending("all", tab);
  items.value = data;
  activeTab.value = tab;
};

onMounted(async () => {
  try {
    items.value = await fetchTrending("all", "day");
  } catch (err) {
    console.error(err);
  }
});
</script>

<style scoped lang="scss">
.trending_container {
  --panel-bg: #ffffff;
}
.dark .trending_container {
  --panel-bg: #1e293b;
}

.trending_scroller {
  position: relative;
  overflow: hidden;

  /* 右側霧化遮罩 */
  &::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 96px;
    height: 100%;
    pointer-events: none;
    z-index: 1;
    background: linear-gradient(
      to right,
      rgba(255, 255, 255, 0) 0%,
      var(--panel-bg) 100%
    );
  }

  .scroller_box {
    animation: scroll-left 40s linear infinite;
    width: max-content;

    &:hover {
      animation-play-state: paused;
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s ease;
}

.fade-leave-to,
.fade-enter-from {
  opacity: 0;
}

.scroller_box.fade-enter-active,
.scroller_box.fade-leave-active {
  animation: none !important;
}

@keyframes scroll-left {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
</style>
