import { FirebaseError } from 'firebase/app'
import { describe, expect, it } from 'vitest'
import type { BrewLog, BrewStage } from '~/types/brew'
import { beanFromLog } from '~/utils/beanFromLog'
import { firestoreErrorMessage } from '~/utils/firestoreError'
import { logPhotos, photosSize } from '~/utils/image'
import { safeRedirect } from '~/utils/redirect'
import { stageIcon, stageText } from '~/utils/stageText'

describe('safeRedirect', () => {
  it('allows relative same-origin paths only', () => {
    expect(safeRedirect('/journal')).toBe('/journal')
    expect(safeRedirect('/gear?tab=1')).toBe('/gear?tab=1')
    expect(safeRedirect('//evil.example')).toBe('/')
    expect(safeRedirect('https://evil.example')).toBe('/')
    expect(safeRedirect(undefined)).toBe('/')
    expect(safeRedirect(123)).toBe('/')
  })
})

describe('beanFromLog', () => {
  const baseLog: BrewLog = {
    id: 'log-1',
    createdAt: '2026-01-01T00:00:00.000Z',
    bean: { name: '耶加雪菲', nameEn: 'Yirgacheffe', process: '日曬', roaster: 'Nomad', roast: '淺焙' },
    dose: 16,
    water: 240,
    gearId: 'v60-daily',
    overall: 4.5,
    scores: { acidity: 4, sweetness: 4, body: 3.5, aftertaste: 4, cleanliness: 4.5 },
    flavors: [],
    notes: '',
    tags: []
  }

  it('extracts bean info and recipe from a full log', () => {
    const result = beanFromLog(baseLog)
    expect(result.info.name).toBe('耶加雪菲')
    expect(result.info.bloomSeconds).toBe(35)
    expect(result.recipe).toEqual({ dose: 16, ratio: 15, gearId: 'v60-daily', method: undefined })
  })

  it('omits recipe for taste-only logs', () => {
    const { dose: _d, water: _w, ...tasteLog } = baseLog
    const result = beanFromLog({ ...tasteLog, mode: 'taste' })
    expect(result.recipe).toBeUndefined()
  })
})

describe('stageText & stageIcon', () => {
  const pourStage: BrewStage = {
    key: 's1',
    type: 'pour',
    label: '注水 (Pour)',
    name: '注水',
    shortLabel: '注水',
    targetMass: 140,
    plannedAt: 35,
    hint: '中心細水流劃圈'
  }
  const waitStage: BrewStage = {
    key: 's2',
    type: 'wait',
    label: '斷水等待 (Pause)',
    name: '斷水等待',
    shortLabel: '斷水',
    targetMass: null,
    plannedAt: 55,
    hint: '等待水位下降'
  }

  it('formats done, active, and pending states', () => {
    expect(stageText(pourStage, { key: 's1', label: '注水', t: 40, m: 142 }, 'done', 165)).toBe('00:40 / 142g')
    expect(stageText(pourStage, undefined, 'active', 165)).toBe('進行中 / 至 140g')
    expect(stageText(pourStage, undefined, 'pending', 165)).toBe('00:35 · 至 140g')
    expect(stageText(waitStage, undefined, 'active', 165)).toBe('斷水等待中…')
    expect(stageText(waitStage, undefined, 'pending', 165)).toBe('00:55 起斷水')
  })

  it('returns the right icon for each stage status', () => {
    expect(stageIcon(pourStage, 'done')).toBe('check_circle')
    expect(stageIcon(pourStage, 'active')).toBe('electric_bolt')
    expect(stageIcon(waitStage, 'active')).toBe('hourglass_top')
    expect(stageIcon(waitStage, 'pending')).toBe('pause_circle')
  })
})

describe('logPhotos & photosSize', () => {
  it('supports both multi-photo and legacy single-photo logs', () => {
    expect(logPhotos({ photos: ['a', 'bb'] })).toEqual(['a', 'bb'])
    expect(logPhotos({ photo: 'legacy' })).toEqual(['legacy'])
    expect(logPhotos({ photo: null })).toEqual([])
    expect(photosSize(['abc', 'de'])).toBe(5)
  })
})

describe('firestoreErrorMessage', () => {
  it('maps known FirebaseError codes to Chinese explanations', () => {
    const err = new FirebaseError('firestore/permission-denied', 'Missing permissions')
    expect(firestoreErrorMessage(err)).toContain('沒有寫入權限')
    expect(firestoreErrorMessage(err)).toContain('permission-denied')
  })

  it('handles generic errors gracefully', () => {
    expect(firestoreErrorMessage(new Error('boom'))).toBe('boom')
  })
})
