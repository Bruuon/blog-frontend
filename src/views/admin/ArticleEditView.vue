<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 mb-6">
      {{ isEdit ? 'Edit Article' : 'Create Article' }}
    </h2>

    <el-alert v-if="saveError" :title="saveError" type="error" show-icon class="mb-4" @close="saveError = ''" />
    <el-alert v-if="saveSuccess" title="Saved successfully!" type="success" show-icon class="mb-4" @close="saveSuccess = ''" />

    <el-form :model="form" label-position="top" class="max-w-4xl">
      <el-form-item label="Title" required>
        <el-input v-model="form.title" placeholder="Article title" />
      </el-form-item>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <el-form-item label="Category">
          <el-select v-model="form.category" placeholder="Select category" clearable class="w-full" popper-class="category-popper">
            <el-option v-for="cat in categories" :key="cat._id" :label="cat.name" :value="cat._id" />
          </el-select>
        </el-form-item>

        <el-form-item label="Status">
          <el-select v-model="form.status" class="w-full" popper-class="category-popper">
            <el-option label="Draft" value="draft" />
            <el-option label="Published" value="published" />
          </el-select>
        </el-form-item>
      </div>

      <el-form-item label="Tags">
        <el-input v-model="tagsInput" placeholder="Enter tags separated by commas" />
      </el-form-item>

      <el-form-item label="Summary">
        <el-input v-model="form.summary" type="textarea" :rows="2" placeholder="Brief summary of the article" />
      </el-form-item>

      <el-form-item label="Content" required>
        <MdEditor v-model="form.content" :preview="false" style="height: 500px" />
      </el-form-item>

      <div class="flex items-center gap-3 mt-6">
        <el-button type="primary" :loading="saving" @click="handleSave">
          {{ isEdit ? 'Update' : 'Create' }}
        </el-button>
        <el-button @click="$router.back()">Cancel</el-button>
        <router-link to="/" class="text-sm text-gray-500 hover:text-blue-600 no-underline ml-auto">
          &larr; Back to blog
        </router-link>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { MdEditor } from 'md-editor-v3'
import 'md-editor-v3/lib/style.css'
import { getArticle, createArticle, updateArticle, getCategories } from '@/api'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.params.id)
const saving = ref(false)
const saveError = ref('')
const saveSuccess = ref(false)
const categories = ref([])
const tagsInput = ref('')

const form = reactive({
  title: '',
  content: '',
  summary: '',
  category: null,
  status: 'draft',
})

onMounted(async () => {
  try {
    const { data } = await getCategories()
    categories.value = data
  } catch {}

  if (isEdit.value) {
    try {
      const { data } = await getArticle(route.params.id)
      form.title = data.title
      form.content = data.content
      form.summary = data.summary || ''
      form.category = data.category?._id || null
      form.status = data.status
      tagsInput.value = data.tags?.join(', ') || ''
    } catch {}
  }
})

async function handleSave() {
  saveError.value = ''
  saveSuccess.value = false

  if (!form.title.trim()) {
    saveError.value = 'Title is required'
    return
  }
  if (!form.content.trim()) {
    saveError.value = 'Content is required'
    return
  }

  saving.value = true
  try {
    const payload = {
      title: form.title,
      content: form.content,
      summary: form.summary,
      category: form.category || undefined,
      status: form.status,
      tags: tagsInput.value ? tagsInput.value.split(',').map(t => t.trim()).filter(Boolean) : [],
    }

    if (isEdit.value) {
      await updateArticle(route.params.id, payload)
    } else {
      await createArticle(payload)
    }
    saveSuccess.value = true
    setTimeout(() => router.push('/admin/articles'), 600)
  } catch (err) {
    saveError.value = err.response?.data?.message || 'Save failed. Check the console for details.'
  } finally {
    saving.value = false
  }
}
</script>

<style>
/* Ensure select dropdowns render above MdEditor overlays */
.category-popper {
  z-index: 10000 !important;
}
</style>
