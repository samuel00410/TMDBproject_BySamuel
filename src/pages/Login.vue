<template>
  <div
    class="flex justify-center items-center"
    style="height: calc(100vh - 68px)"
  >
    <form @submit.prevent>
      <fieldset
        class="fieldse h-[500px] bg-base-200 border-base-300 rounded-box w-xs border p-4 flex flex-col justify-around"
      >
        <div class="text-3xl text-blue-400">登入</div>
        <div class="flex flex-col gap-6">
          <div>
            <label class="label">使用者名稱/信箱</label>
            <input
              v-model="formData.identifier"
              type="text"
              class="input mt-1"
              placeholder="請輸入使用者"
            />
          </div>
          <div class="relative">
            <label class="label">密碼</label>
            <input
              v-model="formData.password"
              :type="showPassword ? 'text' : 'password'"
              class="input mt-1"
              placeholder="請輸入密碼"
            />
            <!-- 顯示密碼可見性切換按鈕 -->
            <button
              title="Reveal Password"
              class="absolute right-0 top-2/3 translate-y-[-50%] p-0 grid place-items-center h-full aspect-square rounded-lg border-none bg-dark-9 border-[6px] border-transparent transition-background duration-125 text-gray-400 outline-none"
              @click="showPassword = !showPassword"
            >
              <svg
                class="w-[50%]"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <mask id="eye-open">
                    <path
                      d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12V20H12H1V12Z"
                      fill="#D9D9D9"
                      stroke="black"
                      stroke-width="1.5"
                      stroke-linejoin="round"
                    />
                  </mask>
                  <mask id="eye-closed">
                    <path
                      d="M1 12C1 12 5 20 12 20C19 20 23 12 23 12V20H12H1V12Z"
                      fill="#D9D9D9"
                    />
                  </mask>
                </defs>
                <path
                  :style="{ opacity: showPassword ? 1 : 0 }"
                  class="lid lid--upper"
                  d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  class="lid lid--lower"
                  d="M1 12C1 12 5 20 12 20C19 20 23 12 23 12"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <g :mask="showPassword ? 'url(#eye-open)' : 'url(#eye-closed)'">
                  <g class="eye">
                    <circle cx="12" cy="12" r="4" fill="currentColor" />
                    <circle cx="13" cy="11" r="1" fill="black" />
                  </g>
                </g>
              </svg>
            </button>
          </div>
        </div>
        <div>
          <button @click="handleLogin" class="btn btn-neutral w-full">
            {{ loading ? "處理中..." : "登入" }}
          </button>
          <!-- 顯示錯誤訊息 -->
          <div v-if="error" class="toast toast-center toast-top">
            <div class="alert alert-error">
              <span>{{ error }}</span>
            </div>
          </div>
        </div>
      </fieldset>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { useRouter } from "vue-router";
import { type iLoginForm } from "../types/iAuth/iAuth";
import { useAuth } from "../composables/useAuth";

const { login, loading, error } = useAuth();
const router = useRouter();
const isBlinking = ref(false);
const showPassword = ref(true); // 預設顯示密碼(睜眼)

const formData = reactive({
  identifier: "",
  password: "",
});

const handleLogin = async () => {
  try {
    await login(formData);
    // 註冊成功後的處理，例如跳轉到登入頁面
    router.push("/");
  } catch (err) {
    console.error(err);
  }
};

// -- 眨眼事件 --
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const blinkSequence = async () => {
  for (let i = 0; i < 2; i++) {
    isBlinking.value = !isBlinking.value;
    await sleep(150);
    isBlinking.value = !isBlinking.value;
    if (i === 0) await sleep(150);
  }
};

// onMounted(() => setInterval(blinkSequence, 3000));
</script>

<style scoped>
.blinking .lid--upper {
  animation: blink-upper 0.3s ease-in-out forwards;
}
.blinking .lid--lower {
  animation: blink-lower 0.3s forwards;
}

@keyframes blink-upper {
  0% {
    d: path("M1 12C1 12 5 4 12 4C19 4 23 12 23 12");
  }
  100% {
    d: path("M1 12C1 12 5 20 12 20C19 20 23 12 23 12");
  }
}

@keyframes blink-lower {
  0% {
    d: path("M1 12C1 12 5 20 12 20C19 20 23 12 23 12");
  }
  100% {
    d: path("M1 12C1 12 5 20 12 20C19 20 23 12 23 12");
  }
}
</style>
