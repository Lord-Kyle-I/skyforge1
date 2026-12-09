import { createRouter, createWebHistory } from 'vue-router'
import HomeView from "@/components/views/HomeView.vue";
import ItemsView from "@/components/views/ItemsView.vue";
import ProfileView from "@/components/views/ProfileView.vue";
import BuilderView from "@/components/views/BuilderView.vue";
import CommunityView from "@/components/views/CommunityView.vue";
import BuildView from "@/components/views/BuildView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView},
    { path: '/items', name: 'items', component: ItemsView},
    { path: '/profile', name: 'profile', component: ProfileView},
    { path: '/builder', name: 'builder', component: BuilderView},
    { path: '/community', name: 'community', component: CommunityView},
    { path: '/community/:id', name: 'build', component: BuildView}
  ],
})

export default router
