// 管理深色模式的 composable
import { ref, watch } from "vue";

const isDark = ref(false);

// 套用主題到 HTML 元素
const applyTheme = () => {
  if (isDark.value) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  saveTheme();
};

const toggleDarkMode = () => {
  isDark.value = !isDark.value;
};

const saveTheme = () => {
  localStorage.setItem("theme", isDark.value ? "dark" : "light");
};

const loadTheme = () => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    isDark.value = true;
  } else if (saved === "light") {
    isDark.value = false;
  } else {
    // 如果沒有儲存的主題，使用系統偏好
    isDark.value = window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
};

// 初始化主題
const initTheme = () => {
  loadTheme();
  applyTheme();
};

// 監聽 isDark 變化並套用主題
watch(isDark, () => {
  applyTheme();
});

export const useDarkMode = () => {
  return {
    isDark,
    toggleDarkMode,
    initTheme,
  };
};
