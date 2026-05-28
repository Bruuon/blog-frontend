<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Categories</h2>

    <!-- Add form -->
    <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
      <el-form inline @submit.prevent="handleAdd">
        <el-form-item>
          <el-input v-model="newName" placeholder="Category name" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="newDescription" placeholder="Description (optional)" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="adding" @click="handleAdd">Add</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- Table -->
    <el-table :data="categories" stripe v-loading="loading">
      <el-table-column prop="name" label="Name" min-width="150" />
      <el-table-column prop="description" label="Description" min-width="250" show-overflow-tooltip />
      <el-table-column label="Date" width="150">
        <template #default="{ row }">
          {{ new Date(row.createdAt).toLocaleDateString() }}
        </template>
      </el-table-column>
      <el-table-column label="Actions" width="180" fixed="right">
        <template #default="{ row }">
          <el-button text type="primary" size="small" @click="openEdit(row)">Edit</el-button>
          <el-popconfirm title="Delete this category?" @confirm="handleDelete(row._id)">
            <template #reference>
              <el-button text type="danger" size="small">Delete</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <!-- Edit dialog -->
    <el-dialog v-model="dialogVisible" title="Edit Category" width="400px">
      <el-form>
        <el-form-item label="Name">
          <el-input v-model="editForm.name" />
        </el-form-item>
        <el-form-item label="Description">
          <el-input v-model="editForm.description" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" :loading="saving" @click="handleUpdate">Save</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getCategories, createCategory, updateCategory, deleteCategory } from '@/api'

const categories = ref([])
const loading = ref(false)
const adding = ref(false)
const saving = ref(false)
const newName = ref('')
const newDescription = ref('')
const dialogVisible = ref(false)
const editForm = reactive({ id: '', name: '', description: '' })

onMounted(() => loadCategories())

async function loadCategories() {
  loading.value = true
  try {
    const { data } = await getCategories()
    categories.value = data
  } finally {
    loading.value = false
  }
}

async function handleAdd() {
  if (!newName.value.trim()) return
  adding.value = true
  try {
    await createCategory({ name: newName.value.trim(), description: newDescription.value.trim() })
    newName.value = ''
    newDescription.value = ''
    loadCategories()
  } finally {
    adding.value = false
  }
}

function openEdit(row) {
  editForm.id = row._id
  editForm.name = row.name
  editForm.description = row.description || ''
  dialogVisible.value = true
}

async function handleUpdate() {
  saving.value = true
  try {
    await updateCategory(editForm.id, { name: editForm.name, description: editForm.description })
    dialogVisible.value = false
    loadCategories()
  } finally {
    saving.value = false
  }
}

async function handleDelete(id) {
  try {
    await deleteCategory(id)
    loadCategories()
  } catch {}
}
</script>
