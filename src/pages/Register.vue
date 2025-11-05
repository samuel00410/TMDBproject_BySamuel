<template>
  <div
    class="flex justify-center items-center"
    style="height: calc(100vh - 68px)"
  >
    <form @submit.prevent="handleRegister">
      <fieldset
        class="fieldset h-[500px] bg-base-200 border-base-300 rounded-box w-xs border p-4 flex flex-col justify-around gap-4"
      >
        <div class="text-3xl text-blue-400">註冊</div>
        <div class="flex flex-col gap-6">
          <div>
            <label class="label">使用者名稱</label>
            <input
              v-model="formData.username"
              type="text"
              class="input mt-1"
              placeholder="請輸入使用者"
            />
          </div>
          <div>
            <label class="label">信箱</label>
            <input
              v-model="formData.email"
              type="text"
              class="input mt-1"
              placeholder="請輸入信箱"
            />
          </div>
          <div>
            <label class="label">密碼</label>
            <input
              v-model="formData.password"
              :type="showPwd ? 'text' : 'password'"
              class="input mt-1"
              placeholder="請輸入密碼"
            />
            <label
              class="mt-2 flex items-center gap-2 cursor-pointer select-none"
            >
              <input type="checkbox" class="checkbox" v-model="showPwd" />
              <span class="text-sm">顯示密碼</span>
            </label>
          </div>
          <div>
            <label class="label">確認密碼</label>
            <input
              v-model="confirmPassword"
              type="text"
              class="input mt-1"
              placeholder="再次輸入密碼"
            />
          </div>
        </div>
        <div>
          <button class="btn btn-neutral w-full">
            {{ loading ? "處理中..." : "註冊" }}
          </button>
          <p v-if="error" class="text-error text-sm">{{ error }}</p>
          <!-- 顯示錯誤訊息 -->
          <div v-if="showError" class="toast toast-center toast-top">
            <div class="alert alert-error">
              <span>請確認所有欄位均已正確填寫</span>
            </div>
          </div>
        </div>
      </fieldset>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { type iRegisterForm } from "../types/iAuth/iAuth";
import { useAuth } from "../composables/useAuth";

const { register, loading, error } = useAuth();
const router = useRouter();

const formData = reactive<iRegisterForm>({
  username: "",
  email: "",
  password: "",
});

const confirmPassword = ref("");
const showPwd = ref(false);
const showError = ref(false);

// 驗證信箱
const emailValid = computed(() => /\S+@\S+\.\S+/.test(formData.email));
// 驗證密碼
const passwordValid = computed(
  () => formData.password && formData.password === confirmPassword.value
);

const canSubmit = computed(
  () => formData.username.length >= 3 && emailValid.value && passwordValid.value
);

const handleRegister = async () => {
  if (!canSubmit.value) {
    showError.value = true;
    setTimeout(() => {
      showError.value = false;
    }, 3000);
    return;
  }

  try {
    await register(formData);
    // 註冊成功後的處理，例如跳轉到登入頁面
    router.push("/");
  } catch (err) {
    console.error(err);
  }
};
</script>

<style scoped></style>
