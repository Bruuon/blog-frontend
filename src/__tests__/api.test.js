import { describe, it, expect, beforeEach } from 'vitest'
import api from '@/api/index.js'

describe('API Axios Instance', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('request interceptor attaches Authorization header when token exists', () => {
    localStorage.setItem('token', 'test-bearer-token')

    const config = { headers: {} }
    const interceptor = api.interceptors.request.handlers[0]
    const result = interceptor.fulfilled(config)

    expect(result.headers.Authorization).toBe('Bearer test-bearer-token')
  })

  it('request interceptor does NOT attach header when no token', () => {
    const config = { headers: {} }
    const interceptor = api.interceptors.request.handlers[0]
    const result = interceptor.fulfilled(config)

    expect(result.headers.Authorization).toBeUndefined()
  })
})
