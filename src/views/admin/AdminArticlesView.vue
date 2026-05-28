<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Articles</h2>
      <el-button type="primary" @click="$router.push('/admin/articles/create')">
        + New Article
      </el-button>
    </div>

    <el-table :data="articles" stripe v-loading="loading" class="w-full">
      <el-table-column prop="title" label="Title" min-width="200" show-overflow-tooltip />
      <el-table-column prop="category.name" label="Category" width="130" />
      <el-table-column prop="status" label="Status" width="110">
        <template #default="{ row }">
          <el-tag :type="row.status === 'published' ? 'success' : 'info'" size="small">
            {{ row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="Date" width="130">
        <template #default="{ row }">
          {{ new Date(row.createdAt).toLocaleDateString() }}
        </template>
      </el-table-column>
      <el-table-column label="Actions" width="180" fixed="right">
        <template #default="{ row }">
          <el-button text type="primary" size="small" @click="$router.push(`/admin/articles/${row._id}/edit`)">
            Edit
          </el-button>
          <el-popconfirm title="Delete this article?" @confirm="handleDelete(row._id)">
            <template #reference>
              <el-button text type="danger" size="small">Delete</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <div class="mt-6 flex justify-center">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pagination.limit"
        :total="pagination.total"
        layout="prev, pager, next"
        background
        @current-change="loadArticles"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import { adminGetArticles, deleteArticle } from '@/api'

const articles = ref([])
const loading = ref(false)
const currentPage = ref(1)
const pagination = reactive({ limit: 10, total: 0 })

onMounted(() => loadArticles())

async function loadArticles(page = 1) {
  loading.value = true
  try {
    const { data } = await adminGetArticles({ page, limit: 10 })
    articles.value = data.articles
    pagination.total = data.pagination.total
    pagination.limit = data.pagination.limit
    currentPage.value = data.pagination.page
  } finally {
    loading.value = false
  }
}

async function handleDelete(id) {
  try {
    await deleteArticle(id)
    loadArticles(currentPage.value)
  } catch {}
}
</script>
