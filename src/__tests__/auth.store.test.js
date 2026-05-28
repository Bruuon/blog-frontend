import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '@/stores/auth'

// Mock the API module
vi.mock('@/api', () => ({
  login: vi.fn(),
  getMe: vi.fn(),
}))

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('initial state has no token and no user', () => {
    const store = useAuthStore()
    expect(store.token).toBe('')
    expect(store.user).toBeNull()
    expect(store.isLoggedIn).toBe(false)
  })

  it('login() sets token in state and localStorage', async () => {
    const { login } = await import('@/api')
    login.mockResolvedValueOnce({
      data: {
        token: 'test-token-abc',
        user: { id: '1', username: 'admin', role: 'admin' },
      },
    })

    const store = useAuthStore()
    await store.login({ username: 'admin', password: 'admin123' })

    expect(store.token).toBe('test-token-abc')
    expect(store.user.username).toBe('admin')
    expect(store.isLoggedIn).toBe(true)
    expect(localStorage.getItem('token')).toBe('test-token-abc')
  })

  it('logout() clears token and user from state and localStorage', () => {
    localStorage.setItem('token', 'some-token')
    localStorage.setItem('user', JSON.stringify({ id: '1', username: 'admin' }))

    const store = useAuthStore()
    // Manually set state
    store.token = 'some-token'
    store.user = { id: '1', username: 'admin' }

    store.logout()

    expect(store.token).toBe('')
    expect(store.user).toBeNull()
    expect(store.isLoggedIn).toBe(false)
    expect(localStorage.getItem('token')).toBeNull()
    expect(localStorage.getItem('user')).toBeNull()
  })
})
