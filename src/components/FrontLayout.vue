<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <!-- Navbar -->
    <header class="bg-white shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <router-link to="/" class="text-xl font-bold text-gray-800 no-underline">
          My Blog
        </router-link>

        <!-- Desktop nav -->
        <nav class="hidden md:flex items-center gap-6">
          <router-link
            v-for="cat in categories"
            :key="cat._id"
            :to="`/category/${cat.name}`"
            class="text-gray-600 hover:text-blue-600 transition-colors no-underline"
          >
            {{ cat.name }}
          </router-link>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search..."
            class="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 w-48"
            @keyup.enter="onSearch"
          />
          <router-link
            to="/admin/articles/create"
            class="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 transition-colors no-underline"
          >
            Write
          </router-link>
        </nav>

        <!-- Mobile hamburger -->
        <button class="md:hidden text-gray-600" @click="mobileOpen = !mobileOpen">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <div v-if="mobileOpen" class="md:hidden px-4 pb-4 space-y-3 bg-white border-t">
        <router-link
          v-for="cat in categories"
          :key="cat._id"
          :to="`/category/${cat.name}`"
          class="block text-gray-600 py-1 no-underline"
          @click="mobileOpen = false"
        >
          {{ cat.name }}
        </router-link>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search..."
          class="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
          @keyup.enter="onSearch"
        />
        <router-link
          to="/admin/articles/create"
          class="block bg-blue-600 text-white text-center px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors no-underline"
          @click="mobileOpen = false"
        >
          Write an Article
        </router-link>
      </div>
    </header>

    <!-- Main content -->
    <main class="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t py-6 text-center text-sm text-gray-500">
      &copy; {{ new Date().getFullYear() }} My Blog. All rights reserved.
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCategories } from '@/api'

const router = useRouter()
const categories = ref([])
const searchQuery = ref('')
const mobileOpen = ref(false)

onMounted(async () => {
  try {
    const { data } = await getCategories()
    categories.value = data
  } catch {}
})

function onSearch() {
  if (searchQuery.value.trim()) {
    router.push({ name: 'home', query: { search: searchQuery.value.trim() } })
  }
}
</script>
