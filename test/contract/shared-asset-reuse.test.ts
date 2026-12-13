import { describe, expect, it } from 'bun:test'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'

const ASSETS = 'assets'
const REPO_ROOT = process.cwd()
const ASSETS_ROOT = join(REPO_ROOT, ASSETS)

const read = (path: string) => readFileSync(join(REPO_ROOT, path), 'utf8')

const collectFiles = (dir: string, out: string[] = []): string[] => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) collectFiles(path, out)
    else if (entry.isFile()) out.push(path)
  }
  return out
}

/**
 * Duplicate *content* is allowed only where the same artwork is published under
 * two semantic paths: a DEGEN's gallery image and the copy a team-card or grail
 * table references. Both paths are live, so collapsing them would break one
 * surface's contract to save a few kilobytes.
 */
const isIntentionalVariantPair = (paths: string[]) => {
  const hasGalleryCopy = paths.some((path) => path.includes('/degens/nfts/'))
  const hasCuratedCopy = paths.some(
    (path) => path.includes('/degens/team/') || path.includes('/degens/grails/')
  )
  return hasGalleryCopy && hasCuratedCopy
}

// Legal archives preserve exact bytes across releases; /terms.txt remains a
// backward-compatible endpoint. Their hashes are checked by legal-publication.test.ts.
const isLegalArchiveCopy = (paths: string[]) =>
  paths.every(
    (path) => path === 'assets/terms.txt' || /^assets\/legal\/\d+\.\d+(?:\.\d+)?\//.test(path)
  )

describe('shared asset reuse', () => {
  it('stores duplicate asset content only as registered variants or legal archives', () => {
    const byHash = new Map<string, string[]>()
    for (const file of collectFiles(ASSETS_ROOT)) {
      const digest = createHash('sha256').update(readFileSync(file)).digest('hex')
      byHash.set(digest, [...(byHash.get(digest) ?? []), relative(REPO_ROOT, file)])
    }

    const unregistered = [...byHash.values()]
      .filter(
        (paths) =>
          paths.length > 1 && !isIntentionalVariantPair(paths) && !isLegalArchiveCopy(paths)
      )
      .map((paths) => paths.join(' == '))

    expect(
      unregistered,
      'Duplicate content must be an intentional DEGEN variant pair or a versioned legal archive; otherwise reference the original file'
    ).toEqual([])
  }, 15_000)

  it('keeps the shared assets dir free of generated files', () => {
    const generated = readdirSync(ASSETS_ROOT).filter(
      (entry) => entry === 'robots.txt' || /^sitemap.*\.xml$/.test(entry)
    )

    // Every Astro app uses ../../assets as publicDir, so a generated file here
    // would be copied into each app's output.
    expect(generated).toEqual([])
  })
})

describe('shared image behaviour', () => {
  it('keeps the attribute contract in one module', () => {
    const core = read('packages/ui/src/lib/image-attributes.ts')

    for (const rule of [
      'Image src is required',
      "decoding: attributes.decoding ?? 'async'",
      "priority || preload ? 'eager' : 'lazy'",
      'IMAGE_FILL_STYLE',
    ]) {
      expect(core, `the shared core owns: ${rule}`).toContain(rule)
    }
  })

  it('has every surface delegate to it instead of restating the derivation', () => {
    const surfaces = {
      'apps/web/src/runtime/image-props.mjs': "from '@nl/ui/lib/image-attributes'",
      'apps/smashers/src/runtime/Image.tsx': "from '@nl/ui/lib/image-attributes'",
      'packages/ui/src/components/custom/optimized-image/index.tsx':
        "from '@nl/ui/lib/image-attributes'",
    }

    for (const [path, importLine] of Object.entries(surfaces)) {
      const source = read(path)
      expect(source, `${path} must use the shared contract`).toContain(importLine)
      // The rules themselves must not be restated alongside the import.
      expect(source, `${path} must not restate the loader defaults`).not.toContain(
        "decoding: attributes.decoding ?? 'async'"
      )
    }
  })

  it('keeps each image pipeline app-local and optimizer-free', () => {
    // web resolves build-time variants from a manifest; smashers serves the
    // plain asset path (the deploy has no optimizer endpoint).
    expect(read('apps/web/src/runtime/image-props.mjs')).toContain('/__images/')
    expect(read('apps/smashers/src/runtime/Image.tsx')).not.toContain('/_vercel/image')
  })
})

describe('shared icon vocabulary', () => {
  it('keeps the shared nav glyphs inline rather than importing an icon library', () => {
    const source = read('packages/ui/src/components/custom/nav-icon/index.tsx')

    expect(source).not.toContain("from 'lucide-solid'")
    expect(source).toContain('const iconPaths = {')
  })

  it('keeps the private app shell on direct icon imports', () => {
    // The app's own navigation is a separate bundle boundary on purpose; the
    // performance contract in app-performance.test.ts pins the same rule.
    const source = read('apps/app/src/components/AppNavIcon.tsx')

    expect(source).toContain("from 'lucide-solid'")
  })
})
