import { createRouter, createWebHistory } from 'vue-router'
import HomeView from "@/components/views/HomeView.vue";
import ItemsView from "@/components/views/ItemsView.vue";
import ProfileView from "@/components/views/ProfileView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView},
    { path: '/items', name: 'items', component: ItemsView},
    { path: '/profile/:username', name: 'profile', component: ProfileView}
  ],
})

export default router
