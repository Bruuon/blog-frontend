import { createRouter, createWebHistory } from 'vue-router'
import FrontLayout from '@/components/FrontLayout.vue'
import AdminLayout from '@/components/AdminLayout.vue'
import HomeView from '@/views/front/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: FrontLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
        },
        {
          path: 'article/:id',
          name: 'article',
          component: () => import('@/views/front/ArticleView.vue'),
        },
        {
          path: 'category/:name',
          name: 'category',
          component: HomeView,
        },
      ],
    },
    {
      path: '/admin',
      component: AdminLayout,
      children: [
        {
          path: 'login',
          name: 'login',
          component: () => import('@/views/admin/LoginView.vue'),
        },
        {
          path: 'register',
          name: 'register',
          component: () => import('@/views/admin/RegisterView.vue'),
        },
        {
          path: '',
          redirect: '/admin/articles',
        },
        {
          path: 'articles',
          name: 'admin-articles',
          meta: { requiresAuth: true },
          component: () => import('@/views/admin/AdminArticlesView.vue'),
        },
        {
          path: 'articles/create',
          name: 'article-create',
          meta: { requiresAuth: true },
          component: () => import('@/views/admin/ArticleEditView.vue'),
        },
        {
          path: 'articles/:id/edit',
          name: 'article-edit',
          meta: { requiresAuth: true },
          component: () => import('@/views/admin/ArticleEditView.vue'),
        },
        {
          path: 'categories',
          name: 'admin-categories',
          meta: { requiresAuth: true },
          component: () => import('@/views/admin/AdminCategoriesView.vue'),
        },
      ],
    },
  ],
})

// Navigation guard
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('token')
    if (!token) {
      return next('/admin/login')
    }
  }
  next()
})

export default router
