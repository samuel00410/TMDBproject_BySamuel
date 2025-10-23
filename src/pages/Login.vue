<template>
  <div
    class="flex justify-center items-center"
    style="height: calc(100vh - 68px)"
  >
    <form @submit.prevent="handleLogin">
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
          <div>
            <label class="label">密碼</label>
            <input
              v-model="formData.password"
              type="text"
              class="input mt-1"
              placeholder="請輸入密碼"
            />
          </div>
        </div>
        <div>
          <button class="btn btn-neutral w-full">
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
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { type iLoginForm } from "../types/iAuth/iAuth";
import { useAuth } from "../composables/useAuth";

const { login, loading, error } = useAuth();
const router = useRouter();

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
</script>

<style scoped></style>
