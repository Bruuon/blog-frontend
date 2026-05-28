import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getArticles, getArticle } from '@/api'

export const useArticleStore = defineStore('article', () => {
  const articles = ref([])
  const currentArticle = ref(null)
  const pagination = ref({ page: 1, limit: 10, total: 0, pages: 0 })
  const loading = ref(false)

  async function fetchArticles(params = {}) {
    loading.value = true
    try {
      const { data } = await getArticles(params)
      articles.value = data.articles
      pagination.value = data.pagination
    } finally {
      loading.value = false
    }
  }

  async function fetchArticle(id) {
    loading.value = true
    try {
      const { data } = await getArticle(id)
      currentArticle.value = data
    } finally {
      loading.value = false
    }
  }

  return { articles, currentArticle, pagination, loading, fetchArticles, fetchArticle }
})
