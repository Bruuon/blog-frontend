import { describe, it, expect } from 'vitest'
import { formatDate, truncate } from '@/utils/format'

describe('formatDate', () => {
  it('formats ISO date string to YYYY-MM-DD', () => {
    expect(formatDate('2026-01-15T08:30:00.000Z')).toBe('2026-01-15')
  })

  it('formats another valid date', () => {
    expect(formatDate('2024-12-01')).toBe('2024-12-01')
  })

  it('returns "Invalid date" for empty string', () => {
    expect(formatDate('')).toBe('Invalid date')
  })

  it('returns "Invalid date" for nullish input', () => {
    expect(formatDate(null)).toBe('Invalid date')
    expect(formatDate(undefined)).toBe('Invalid date')
  })

  it('returns "Invalid date" for garbage string', () => {
    expect(formatDate('not-a-date')).toBe('Invalid date')
  })
})

describe('truncate', () => {
  it('returns original string when shorter than maxLength', () => {
    expect(truncate('hello', 10)).toBe('hello')
  })

  it('returns original string when exactly equal to maxLength', () => {
    expect(truncate('hello', 5)).toBe('hello')
  })

  it('truncates and appends ... when string exceeds maxLength', () => {
    expect(truncate('hello world', 5)).toBe('hello...')
  })

  it('returns empty string for empty input', () => {
    expect(truncate('', 10)).toBe('')
  })

  it('returns empty string for nullish input', () => {
    expect(truncate(null, 10)).toBe('')
    expect(truncate(undefined, 10)).toBe('')
  })

  it('handles maxLength of zero', () => {
    expect(truncate('hello', 0)).toBe('...')
  })
})
