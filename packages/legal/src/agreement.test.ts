import { describe, expect, it } from 'bun:test'
import { createTermsAcceptance, isCurrentTermsAcceptance } from './agreement'

describe('versioned terms receipts', () => {
  it('records the accepted text and time', () => {
    const now = new Date('2026-12-13T12:00:00.000Z')
    const receipt = createTermsAcceptance(now)
    expect(receipt.acceptedAt).toBe(now.toISOString())
    expect(isCurrentTermsAcceptance(receipt)).toBe(true)
  })

  it('requires fresh acceptance for legacy, changed, or invalid records', () => {
    const receipt = createTermsAcceptance()
    for (const value of [
      'ACCEPTED',
      true,
      undefined,
      {},
      { ...receipt, version: '0.1' },
      { ...receipt, termsSha256: 'old-text' },
      { ...receipt, acceptedAt: 'invalid' },
    ]) {
      expect(isCurrentTermsAcceptance(value)).toBe(false)
    }
  })
})
