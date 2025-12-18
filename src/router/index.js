import { createRouter, createWebHistory } from 'vue-router'
import CardItems from '@/components/CardItems.vue'
import CardDetail from '@/components/CardDetail.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/' , name: 'home', component : CardItems},
      { path: '/carddetail/:id' , name: 'carddetail', component : CardDetail},
  ],
})

export default router
