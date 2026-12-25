import { describe, expect, it } from 'vitest'
import { formatRatio, formatTime, nameKey, parseTime, round1 } from '~/utils/format'

describe('formatTime', () => {
  it('formats seconds as mm:ss', () => {
    expect(formatTime(0)).toBe('00:00')
    expect(formatTime(35)).toBe('00:35')
    expect(formatTime(165)).toBe('02:45')
    expect(formatTime(165.9)).toBe('02:45')
  })

  it('clamps negative numbers and handles null', () => {
    expect(formatTime(null)).toBe('--:--')
    expect(formatTime(-5)).toBe('00:00')
  })
})

describe('parseTime', () => {
  it('parses mm:ss, full-width colon, and plain seconds', () => {
    expect(parseTime('2:45')).toBe(165)
    expect(parseTime('02:45')).toBe(165)
    expect(parseTime('2：05')).toBe(125)
    expect(parseTime('165')).toBe(165)
    expect(parseTime('0')).toBe(0)
  })

  it('returns null for empty or invalid input', () => {
    expect(parseTime('')).toBeNull()
    expect(parseTime('   ')).toBeNull()
    expect(parseTime('2:60')).toBeNull()
    expect(parseTime('abc')).toBeNull()
    expect(parseTime('2:')).toBeNull()
  })
})

describe('round1 & formatRatio', () => {
  it('rounds to one decimal place', () => {
    expect(round1(15.04)).toBe(15)
    expect(round1(15.05)).toBe(15.1)
    expect(round1(240 / 16)).toBe(15)
  })

  it('formats brew ratios cleanly', () => {
    expect(formatRatio(15)).toBe('1 : 15.0')
    expect(formatRatio(15.5)).toBe('1 : 15.5')
    expect(formatRatio(15.25)).toBe('1 : 15.25')
  })
})

describe('nameKey', () => {
  it('sanitizes Firestore document ids', () => {
    expect(nameKey('  耶加雪菲  ')).toBe('耶加雪菲')
    expect(nameKey('A/B')).toBe('A／B')
    expect(nameKey('')).toBe('_unnamed')
    expect(nameKey('.')).toBe('_unnamed')
    expect(nameKey('..')).toBe('_unnamed')
    expect(nameKey('a'.repeat(250)).length).toBe(200)
  })
})
