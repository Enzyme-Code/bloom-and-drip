import { describe, expect, it } from 'vitest'
import { DEFAULT_METHOD_ID, STEP_META, methodTemplates, newStepId } from '~/data/methods'

describe('methodTemplates', () => {
  it('includes the default method and valid step types', () => {
    const templates = methodTemplates()
    expect(templates.some(t => t.id === DEFAULT_METHOD_ID)).toBe(true)

    for (const t of templates) {
      expect(t.method.steps.length).toBeGreaterThan(0)
      for (const step of t.method.steps) {
        expect(STEP_META[step.type]).toBeDefined()
        if (!STEP_META[step.type].hasWater) {
          expect(step.share).toBeNull()
        }
      }
      const lastWater = [...t.method.steps].reverse().find(s => s.share != null)
      expect(lastWater?.share).toBe(1)
    }
  })

  it('generates distinct step ids', () => {
    const ids = new Set(Array.from({ length: 20 }, () => newStepId()))
    expect(ids.size).toBe(20)
  })
})
