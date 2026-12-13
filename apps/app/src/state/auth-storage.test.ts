import { beforeEach, describe, expect, it } from 'bun:test'

import {
  agreementStore,
  buildAuthCookie,
  clearAllAuth,
  getAgreementAccepted,
  readAuthCookieToken,
  setAgreementAccepted,
  setAuthToken,
} from './auth-storage'
import { LEGAL_VERSION, TERMS_SHA256 } from '@nl/legal'

describe('auth token cookie mirror', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('builds a session cookie with the encoded token', () => {
    const cookie = buildAuthCookie('token-a', 'https:')

    expect(cookie).toContain('nl-auth-token=token-a')
    expect(cookie).toContain('samesite=lax')
    expect(cookie).toContain('secure')
    expect(readAuthCookieToken(cookie)).toBe('token-a')
  })

  it('expires the cookie when the token is cleared', () => {
    const cookie = buildAuthCookie(undefined, 'http:')

    expect(cookie).toContain('nl-auth-token=')
    expect(cookie).toContain('max-age=0')
    expect(cookie).not.toContain('secure')
    expect(readAuthCookieToken(cookie)).toBe('')
  })

  it('resolves functional updates against the previous token', () => {
    setAuthToken('token-a')
    setAuthToken((prev) => `${prev}-b`)

    expect(readAuthCookieToken(buildAuthCookie('token-a-b', 'http:'))).toBe('token-a-b')
    clearAllAuth()
  })

  it('parses the token from a raw Cookie header', () => {
    expect(readAuthCookieToken('other=1; nl-auth-token=abc%2Bdef; more=2')).toBe('abc+def')
    expect(readAuthCookieToken('other=1')).toBeUndefined()
    expect(readAuthCookieToken(null)).toBeUndefined()
  })
})

describe('terms acceptance storage', () => {
  beforeEach(() => {
    window.localStorage.clear()
    agreementStore.sync()
  })

  it('does not migrate an old acceptance flag into acceptance of new terms', () => {
    window.localStorage.setItem('aggreement-accepted', JSON.stringify('ACCEPTED'))
    agreementStore.sync()
    expect(getAgreementAccepted()).toBe('FALSE')
  })

  it('records the version, exact text and acceptance time only on affirmative acceptance', () => {
    setAgreementAccepted('ACCEPTED')
    const receipt = JSON.parse(window.localStorage.getItem('nl-terms-acceptance') ?? '{}')
    expect(receipt.version).toBe(LEGAL_VERSION)
    expect(receipt.termsSha256).toBe(TERMS_SHA256)
    expect(Number.isFinite(Date.parse(receipt.acceptedAt))).toBe(true)
    expect(getAgreementAccepted()).toBe('ACCEPTED')
    setAgreementAccepted('FALSE')
    expect(getAgreementAccepted()).toBe('FALSE')
  })

  it('does not reuse another version or another login session acceptance', () => {
    setAgreementAccepted('ACCEPTED')
    agreementStore.set((record) => record && { ...record, version: 'old' })
    expect(getAgreementAccepted()).toBe('FALSE')
    setAgreementAccepted('ACCEPTED')
    setAuthToken('a-new-login-session')
    expect(getAgreementAccepted()).toBe('FALSE')
    setAgreementAccepted('ACCEPTED')
    clearAllAuth()
    expect(getAgreementAccepted()).toBe('FALSE')
  })
})
