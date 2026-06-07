<template>
  <el-container class="min-h-screen">
    <el-aside width="220px" class="bg-gray-900 text-white">
      <div class="p-5 text-lg font-bold border-b border-gray-700">
        Blog Admin
      </div>
      <el-menu
        :default-active="route.path"
        background-color="#111827"
        text-color="#9ca3af"
        active-text-color="#fff"
        router
      >
        <el-menu-item index="/admin/articles">
          <span>Articles</span>
        </el-menu-item>
        <el-menu-item index="/admin/categories">
          <span>Categories</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="bg-white border-b flex items-center justify-end px-6 h-16">
        <template v-if="authStore.isLoggedIn">
          <span class="mr-4 text-gray-600">{{ user?.username }}</span>
          <el-button text @click="handleLogout">Logout</el-button>
        </template>
        <router-link v-else to="/" class="text-sm text-blue-600 no-underline">
          &larr; Back to blog
        </router-link>
      </el-header>

      <el-main class="bg-gray-50">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const user = computed(() => authStore.user)

function handleLogout() {
  authStore.logout()
  router.push('/admin/login')
}
</script>
