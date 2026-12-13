import { LEGAL_VERSION, TERMS_SHA256 } from './generated/metadata'

/** A local browser receipt, not an account signature or consent to analytics. */
export interface TermsAcceptance {
  version: string
  termsSha256: string
  acceptedAt: string
}

export function isCurrentTermsAcceptance(value: unknown): value is TermsAcceptance {
  if (!value || typeof value !== 'object') return false
  const record = value as Partial<TermsAcceptance>
  return (
    record.version === LEGAL_VERSION &&
    record.termsSha256 === TERMS_SHA256 &&
    typeof record.acceptedAt === 'string' &&
    Number.isFinite(Date.parse(record.acceptedAt))
  )
}

export function createTermsAcceptance(now = new Date()): TermsAcceptance {
  return {
    version: LEGAL_VERSION,
    termsSha256: TERMS_SHA256,
    acceptedAt: now.toISOString(),
  }
}
