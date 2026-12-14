// Legal-document expiry logic (build plan §3.1).

export type DocStatus = 'valid' | 'expiring_soon' | 'expired' | 'no_expiry'

const DAY_MS = 24 * 60 * 60 * 1000

/** Mức cảnh báo a giấy tờ gets unless one is entered (the DB default too). */
export const DEFAULT_WARN_DAYS = 60
// Reminders fire as the expiry crosses each of these day-marks.
export const REMINDER_THRESHOLDS = [60, 30, 15] as const

/** Thời hạn choices: a number of years from ngày ký, or 'none' (không thời hạn). */
export const VALIDITY_TERMS = ['1y', '2y', '5y', 'none'] as const
const TERM_YEARS: Record<string, number> = { '1y': 1, '2y': 2, '5y': 5 }

const VN_OFFSET_MS = 7 * 60 * 60 * 1000

/**
 * Whole calendar days from today (GMT+7) until the expiry day (negative once past).
 * A giấy tờ is valid through the whole day printed on it: the expiry is a date-only
 * value (UTC midnight), so it is compared day to day, never against the clock.
 */
export function daysUntil(expiry: Date, now: Date): number {
  const vn = new Date(now.getTime() + VN_OFFSET_MS)
  const today = Date.UTC(vn.getUTCFullYear(), vn.getUTCMonth(), vn.getUTCDate())
  const day = Date.UTC(expiry.getUTCFullYear(), expiry.getUTCMonth(), expiry.getUTCDate())
  return Math.round((day - today) / DAY_MS)
}

/**
 * Không thời hạn never expires; otherwise a giấy tờ turns Sắp hết hạn once its
 * expiry is within its own mức cảnh báo. One without a hết hạn reads Còn hạn.
 */
export function documentStatus(
  doc: { expiryDate: Date | null; validityTerm: string | null; warnDays: number },
  now: Date
): DocStatus {
  if (doc.validityTerm === 'none') return 'no_expiry'
  if (!doc.expiryDate) return 'valid'
  const days = daysUntil(doc.expiryDate, now)
  if (days < 0) return 'expired'
  if (days <= doc.warnDays) return 'expiring_soon'
  return 'valid'
}

/** Whether a giấy tờ belongs on Tổng quan: about to run out, or already has. */
export const needsAttention = (status: DocStatus) =>
  status === 'expiring_soon' || status === 'expired'

/**
 * The hết hạn a thời hạn gives: the same ngày `years` after ngày ký, both
 * 'YYYY-MM-DD'. A 29/02 ngày ký lands on 28/02 in a non-leap year. Null for
 * 'none', no thời hạn, or no ngày ký.
 */
export function expiryForTerm(issued: string, term: string | null): string | null {
  const years = term ? TERM_YEARS[term] : undefined
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(issued)
  if (!years || !match) return null
  const [year, month, day] = [Number(match[1]) + years, Number(match[2]), Number(match[3])]
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${year}-${pad(month)}-${pad(Math.min(day, lastDay))}`
}

/**
 * Returns the reminder threshold (60/30/15) that `expiry` lands on exactly
 * today, or null. Intended to run from a daily cron.
 */
export function dueReminderThreshold(expiry: Date | null, now: Date): number | null {
  if (!expiry) return null
  const days = daysUntil(expiry, now)
  return REMINDER_THRESHOLDS.find((threshold) => threshold === days) ?? null
}
