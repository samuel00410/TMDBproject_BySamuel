import { ref } from "vue";
import api from "../api/api";
import type { iRegisterForm, iLoginForm } from "../types/iAuth/iAuth";

export function useAuth() {
  const loading = ref(false);
  const error = ref<string | null>(null);

  const setAuth = (jwt: string, user: any) => {
    localStorage.setItem("token", jwt);
    localStorage.setItem("user", JSON.stringify(user));
  };

  const register = async (payload: iRegisterForm) => {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await api.post(`/auth/local/register`, payload);
      if (data?.jwt && data?.user) {
        setAuth(data.jwt, data.user);
      }
      return data;
    } catch (err: any) {
      error.value = err.message || "註冊失敗";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const login = async (payload: iLoginForm) => {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await api.post("/auth/local", payload);
      if (data?.jwt && data?.user) {
        setAuth(data.jwt, data.user);
      }
      return data;
    } catch (err: any) {
      error.value = err.message || "登入失敗";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return { loading, error, register, login };
}
