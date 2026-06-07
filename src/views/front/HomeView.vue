<template>
  <div>
    <!-- Category tabs -->
    <div class="flex flex-wrap gap-2 mb-6">
      <button
        :class="[
          'px-4 py-1.5 rounded-full text-sm transition-colors',
          !activeCategory ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border'
        ]"
        @click="setCategory('')"
      >
        All
      </button>
      <button
        v-for="cat in categories"
        :key="cat._id"
        :class="[
          'px-4 py-1.5 rounded-full text-sm transition-colors',
          activeCategory === cat.name ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border'
        ]"
        @click="setCategory(cat.name)"
      >
        {{ cat.name }}
      </button>
    </div>

    <!-- Search bar -->
    <div class="mb-6">
      <input
        v-model="searchText"
        type="text"
        placeholder="Search articles..."
        class="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
        @input="debouncedSearch"
      />
    </div>

    <!-- Loading -->
    <div v-if="store.loading" class="text-center py-12 text-gray-500">
      Loading...
    </div>

    <!-- Article cards -->
    <div v-else-if="store.articles.length" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <router-link
        v-for="article in store.articles"
        :key="article._id"
        :to="`/article/${article._id}`"
        class="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 no-underline text-inherit block"
      >
        <div class="flex items-center gap-2 mb-3">
          <span class="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
            {{ article.category?.name || 'Uncategorized' }}
          </span>
          <span class="text-xs text-gray-400">{{ formatDate(article.createdAt) }}</span>
        </div>
        <h2 class="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{{ article.title }}</h2>
        <p class="text-sm text-gray-500 line-clamp-3">{{ article.summary }}</p>
        <div v-if="article.tags?.length" class="mt-3 flex flex-wrap gap-1">
          <span v-for="tag in article.tags" :key="tag" class="text-xs text-gray-400">#{{ tag }}</span>
        </div>
      </router-link>
    </div>

    <!-- Empty -->
    <div v-else class="text-center py-12 text-gray-400">
      No articles found.
    </div>

    <!-- Pagination -->
    <div v-if="store.pagination.pages > 1" class="mt-8 flex justify-center">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="store.pagination.limit"
        :total="store.pagination.total"
        layout="prev, pager, next"
        background
        @current-change="onPageChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDebounceFn } from '@vueuse/core'
import { useArticleStore } from '@/stores/article'
import { getCategories } from '@/api'

const route = useRoute()
const router = useRouter()
const store = useArticleStore()

const categories = ref([])
const activeCategory = ref('')
const searchText = ref('')
const currentPage = ref(1)

onMounted(() => {
  activeCategory.value = (route.name === 'category' && route.params.name) || ''
  searchText.value = route.query.search || ''
  currentPage.value = parseInt(route.query.page) || 1
  loadCategories()
  loadArticles()
})

async function loadCategories() {
  try {
    const { data } = await getCategories()
    categories.value = data
  } catch {}
}

function loadArticles() {
  const params = { page: currentPage.value, limit: 9 }
  if (activeCategory.value) params.category = activeCategory.value
  if (searchText.value) params.search = searchText.value
  store.fetchArticles(params)
}

function setCategory(name) {
  activeCategory.value = name
  currentPage.value = 1
  if (name) {
    router.push({ name: 'category', params: { name } })
  } else {
    router.push({ name: 'home', query: searchText.value ? { search: searchText.value } : {} })
  }
  loadArticles()
}

const debouncedSearch = useDebounceFn(() => {
  currentPage.value = 1
  loadArticles()
  router.push({ name: 'home', query: searchText.value ? { search: searchText.value } : {} })
}, 300)

// React to browser back/forward navigating between category routes
watch(
  () => route.params.name,
  (categoryName) => {
    if (route.name === 'category' || route.name === 'home') {
      activeCategory.value = (route.name === 'category' && categoryName) || ''
      currentPage.value = 1
      loadArticles()
    }
  }
)

watch(
  () => route.query.search,
  (search) => {
    searchText.value = search || ''
    if (route.name === 'home') {
      currentPage.value = 1
      loadArticles()
    }
  }
)

function onPageChange(page) {
  currentPage.value = page
  loadArticles()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>
