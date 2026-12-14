import { describe, expect, it } from 'vitest'

import {
  daysUntil,
  documentStatus,
  dueReminderThreshold,
  expiryForTerm,
} from '@/lib/documents/expiry-checker'

const now = new Date('2026-06-17T00:00:00.000Z')
function inDays(n: number): Date {
  return new Date(now.getTime() + n * 24 * 60 * 60 * 1000)
}
const doc = (expiryDate: Date | null, warnDays = 60, validityTerm: string | null = null) => ({
  expiryDate,
  validityTerm,
  warnDays,
})

describe('daysUntil', () => {
  it('counts whole days, negative when past', () => {
    expect(daysUntil(inDays(30), now)).toBe(30)
    expect(daysUntil(inDays(-5), now)).toBe(-5)
  })
})

describe('documentStatus', () => {
  it('classifies valid / expiring_soon / expired', () => {
    expect(documentStatus(doc(inDays(120)), now)).toBe('valid')
    expect(documentStatus(doc(inDays(45)), now)).toBe('expiring_soon')
    expect(documentStatus(doc(inDays(-1)), now)).toBe('expired')
    expect(documentStatus(doc(null), now)).toBe('valid')
  })

  it("warns from the giấy tờ's own mức cảnh báo", () => {
    expect(documentStatus(doc(inDays(45), 30), now)).toBe('valid')
    expect(documentStatus(doc(inDays(30), 30), now)).toBe('expiring_soon')
    expect(documentStatus(doc(inDays(100), 120), now)).toBe('expiring_soon')
  })

  it('never expires a không thời hạn giấy tờ', () => {
    expect(documentStatus(doc(null, 60, 'none'), now)).toBe('no_expiry')
  })
})

describe('the expiry day itself', () => {
  const expiry = new Date('2026-09-23T00:00:00.000Z') // date-only, as stored

  it('is still valid during that day in Vietnam', () => {
    expect(documentStatus(doc(expiry), new Date('2026-09-23T10:00:00+07:00'))).toBe('expiring_soon')
    expect(documentStatus(doc(expiry), new Date('2026-09-23T23:59:00+07:00'))).toBe('expiring_soon')
  })

  it('is expired from the next Vietnamese day', () => {
    expect(documentStatus(doc(expiry), new Date('2026-09-24T00:30:00+07:00'))).toBe('expired')
  })
})

describe('expiryForTerm', () => {
  it('lands on the same ngày N years after ngày ký', () => {
    expect(expiryForTerm('2024-08-30', '1y')).toBe('2025-08-30')
    expect(expiryForTerm('2024-08-30', '2y')).toBe('2026-08-30')
    expect(expiryForTerm('2024-08-30', '5y')).toBe('2029-08-30')
  })

  it('moves 29/02 to 28/02 in a non-leap year', () => {
    expect(expiryForTerm('2024-02-29', '1y')).toBe('2025-02-28')
    expect(expiryForTerm('2024-02-29', '5y')).toBe('2029-02-28')
  })

  it('gives nothing without a thời hạn in years or a ngày ký', () => {
    expect(expiryForTerm('2024-08-30', 'none')).toBeNull()
    expect(expiryForTerm('2024-08-30', null)).toBeNull()
    expect(expiryForTerm('', '1y')).toBeNull()
  })
})

describe('dueReminderThreshold', () => {
  it('returns the threshold the expiry lands on today', () => {
    expect(dueReminderThreshold(inDays(60), now)).toBe(60)
    expect(dueReminderThreshold(inDays(30), now)).toBe(30)
    expect(dueReminderThreshold(inDays(15), now)).toBe(15)
    expect(dueReminderThreshold(inDays(31), now)).toBeNull()
  })
})
