<template>
  <div class="search_bar">
    <section class="search text-[#000] dark:text-[#3b82f6]">
      <div>
        <form>
          <div>
            <font-awesome-icon
              class="search__icon text-gray-500"
              :icon="['fas', 'magnifying-glass']"
            />
            <input
              class="ml-[10px] w-[600px] px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              type="text"
              placeholder="尋找電影, 電影節目或人物..."
            />
          </div>
        </form>
      </div>
      <div></div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
</script>

<style scoped lang="scss">
.search {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
