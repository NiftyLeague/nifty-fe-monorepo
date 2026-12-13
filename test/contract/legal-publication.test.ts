import { describe, expect, it } from 'bun:test'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { legalDocuments } from '../../packages/legal/src/generated/documents'
import { LEGAL_VERSION, TERMS_SHA256 } from '../../packages/legal/src/generated/metadata'

const read = (path: string) => readFileSync(path, 'utf8')

describe('published legal records', () => {
  it('ships the same terms text and hash as the version accepted in the app', () => {
    const canonical = read('packages/legal/content/terms-of-service.md')
    expect(read('assets/terms.txt')).toBe(canonical)
    expect(read(`assets/legal/${LEGAL_VERSION}/terms.md`)).toBe(canonical)
    expect(createHash('sha256').update(canonical).digest('hex')).toBe(TERMS_SHA256)
    expect(legalDocuments.terms.sha256).toBe(TERMS_SHA256)
  })

  it('keeps legal links usable from the app, docs, and canonical website', () => {
    for (const document of Object.values(legalDocuments)) {
      expect(document.html).not.toMatch(/href="\/(?!\/)/)
      expect(document.html).not.toContain('[CONFIRM]')
      expect(document.html).not.toMatch(/\b(?:AMA|AMM) LLC\b/)
    }
    expect(legalDocuments.terms.html).toContain('https://niftyleague.com/licenses')
  })

  it('identifies the exact shared-art bytes without expanding into character traits', () => {
    const register = JSON.parse(read('packages/legal/registers/shared-assets.json'))
    const manifest = JSON.parse(read('assets/media-manifest.json'))
    const assets = manifest.files ?? manifest.entries ?? manifest
    const driveInventory = JSON.parse(read('packages/legal/registers/drive-shared-inventory.json'))
    expect(register.entries.length).toBeGreaterThan(0)
    for (const entry of register.entries) {
      const source = entry.driveFileId
        ? driveInventory.files.find(
            (file: { driveFileId: string }) => file.driveFileId === entry.driveFileId
          )
        : Array.isArray(assets)
          ? assets.find((asset: { path: string }) => asset.path === entry.path)
          : assets[entry.path]
      expect(source, `Missing shared-art source ${entry.path}`).toBeDefined()
      expect(entry.sha256).toBe(source.sha256)
      expect(entry.bytes).toBe(source.bytes)
      expect(entry.license).toBe('CC-BY-4.0')
      expect(entry.path).not.toContain('/traits/')
      if (entry.driveFileId) {
        expect(entry.sourceUrl).toBe(source.sourceUrl)
        expect(entry.path).toBe(`drive/${source.path}`)
        expect(entry.sha256).toMatch(/^[a-f0-9]{64}$/)
      }
    }
  })

  it('includes token-specific Smashers media without licensing the complete archive', () => {
    const schedule = JSON.parse(read('packages/legal/registers/degen-media.json'))
    const sheet = schedule.formats.find(
      (format: { id: string }) => format.id === 'official-drive-smashers-sheets'
    )
    const archive = schedule.formats.find(
      (format: { id: string }) => format.id === 'official-drive-smashers-archive'
    )
    expect(sheet.scope).toContain('same token')
    expect(archive.scope).toContain('no grant to all archive members')
    expect(legalDocuments['degen-media'].html).toContain(
      'character-specific layered or editable source'
    )
    expect(schedule.transfer).toContain('end on transfer')
  })

  it('preserves the original archived release', () => {
    const original = JSON.parse(read('assets/legal/1.0/manifest.json'))
    expect(original.version).toBe('1.0')
    expect(
      original.artifacts.find(
        (artifact: { path: string }) => artifact.path === 'shared-assets.json'
      ).sha256
    ).toBe(createHash('sha256').update(read('assets/legal/1.0/shared-assets.json')).digest('hex'))
  })

  it('ships the pinned DEGEN license and required third-party notices', () => {
    const manifest = JSON.parse(read(`assets/legal/${LEGAL_VERSION}/manifest.json`))
    for (const value of Object.values(manifest.registers) as string[]) {
      const url = new URL(value)
      expect(url.origin).toBe('https://niftyleague.com')
      expect(() => readFileSync(`assets${url.pathname}`)).not.toThrow()
    }
    expect(manifest.licenses.degen.archivedFile).toBe(
      `https://niftyleague.com/legal/${LEGAL_VERSION}/CBE-COMMERCIAL-NO-HATE.pdf`
    )
    for (const artifact of manifest.artifacts) {
      const bytes = readFileSync(`assets/legal/${LEGAL_VERSION}/${artifact.path}`)
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(artifact.sha256)
    }
    expect(
      manifest.artifacts.some(
        (artifact: { path: string }) => artifact.path === 'third-party/fonts/Roboto-Mono-OFL.txt'
      )
    ).toBe(true)
  })
})
