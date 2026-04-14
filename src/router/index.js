import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../pages/HomePage.vue'),
    },
    {
      path: '/shop',
      name: 'shop',
      component: () => import('../pages/ShopPage.vue'),
    },
    {
      path: '/product/:id',
      name: 'product',
      component: () => import('../pages/ProductPage.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../pages/AboutPage.vue'),
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../pages/CartPage.vue'),
    },
    {
      path: '/artist',
      name: 'artist',
      component: () => import('../pages/ArtistPage.vue'),
    },
    {
      path: '/workshop',
      name: 'workshop',
      component: () => import('../pages/WorkshopPage.vue'),
    },
    {
      path: '/materials',
      name: 'materials',
      component: () => import('../pages/MaterialsPage.vue'),
    },
  ],
})

export default router
