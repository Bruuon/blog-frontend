<template>
  <div v-if="store.loading" class="text-center py-12 text-gray-500">
    Loading...
  </div>

  <article v-else-if="store.currentArticle" class="max-w-3xl mx-auto">
    <router-link to="/" class="text-blue-600 hover:underline text-sm no-underline mb-4 inline-block">
      &larr; Back to articles
    </router-link>

    <h1 class="text-3xl font-bold text-gray-900 mt-4 mb-4">
      {{ store.currentArticle.title }}
    </h1>

    <div class="flex items-center gap-3 text-sm text-gray-500 mb-8">
      <span class="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">
        {{ store.currentArticle.category?.name || 'Uncategorized' }}
      </span>
      <span>{{ formatDate(store.currentArticle.createdAt) }}</span>
      <span>{{ store.currentArticle.viewCount }} views</span>
    </div>

    <div class="prose max-w-none">
      <MdPreview :modelValue="store.currentArticle.content" />
    </div>

    <div v-if="store.currentArticle.tags?.length" class="mt-8 flex flex-wrap gap-2">
      <span v-for="tag in store.currentArticle.tags" :key="tag" class="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
        #{{ tag }}
      </span>
    </div>
  </article>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { MdPreview } from 'md-editor-v3'
import 'md-editor-v3/lib/preview.css'
import { useArticleStore } from '@/stores/article'

const route = useRoute()
const store = useArticleStore()

onMounted(() => {
  store.fetchArticle(route.params.id)
})

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>
