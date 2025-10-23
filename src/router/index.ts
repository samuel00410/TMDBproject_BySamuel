import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";

import HomeView from "../pages/Home.vue";
import LoginView from "../pages/Login.vue";
import RegisterView from "../pages/Register.vue";

const routes: Readonly<RouteRecordRaw[]> = [
  { path: "/", component: HomeView },
  { path: "/login", component: LoginView },
  { path: "/register", component: RegisterView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
