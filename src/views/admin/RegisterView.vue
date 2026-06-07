<template>
  <div class="flex items-center justify-center min-h-[calc(100vh-200px)]">
    <div class="bg-white rounded-lg shadow-sm p-8 w-full max-w-sm">
      <h1 class="text-2xl font-bold text-center mb-6">Create Account</h1>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top" @submit.prevent="handleRegister">
        <el-form-item label="Username" prop="username">
          <el-input v-model="form.username" placeholder="Choose a username" />
        </el-form-item>
        <el-form-item label="Password" prop="password">
          <el-input v-model="form.password" type="password" placeholder="Choose a password" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="w-full" :loading="loading" @click="handleRegister">
            Sign Up
          </el-button>
        </el-form-item>
      </el-form>
      <p v-if="error" class="text-red-500 text-sm text-center mb-3">{{ error }}</p>
      <p class="text-sm text-center text-gray-500">
        Already have an account?
        <router-link to="/admin/login" class="text-blue-600 no-underline">Log in</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const loading = ref(false)
const error = ref('')
const formRef = ref(null)

const form = reactive({
  username: '',
  password: '',
})

const rules = {
  username: [
    { required: true, message: 'Username is required', trigger: 'blur' },
    { min: 3, message: 'Username must be at least 3 characters', trigger: 'blur' },
  ],
  password: [
    { required: true, message: 'Password is required', trigger: 'blur' },
    { min: 6, message: 'Password must be at least 6 characters', trigger: 'blur' },
  ],
}

async function handleRegister() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  error.value = ''
  try {
    await authStore.register({ username: form.username, password: form.password })
    router.push('/admin/articles/create')
  } catch (err) {
    error.value = err.response?.data?.message || 'Registration failed'
  } finally {
    loading.value = false
  }
}
</script>
