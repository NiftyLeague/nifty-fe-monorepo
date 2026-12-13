# Changelog

## [2.4.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v2.3.1...smashers-v2.4.0) (2026-12-13)


### Features

* unify licensing, legal terms, and creator rights ([#2050](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2050)) ([4a1f7cd](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4a1f7cda6249954511fbbe6152dd8a7c49e0dc8b)), closes [#2049](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2049)

## [2.3.1](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v2.3.0...smashers-v2.3.1) (2026-11-24)


### Bug Fixes

* **smashers:** run the Cloudflare build on Node, not Bun ([#2047](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2047)) ([b97ec04](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b97ec044bd80979c76eb8068d76c28323148d274))

## [2.3.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v2.2.1...smashers-v2.3.0) (2026-09-30)


### Features

* **ci:** deploy through the cf CLI; drop the deploy-only wrangler.jsonc files ([#2032](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2032)) ([5338860](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5338860067b28debaaf26f37390f464b79546786))
* **deploy:** deploy all workers via the cf CLI ([#2031](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2031)) ([e33b2aa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e33b2aa3477157f77fe83d5825f1424f1cd0a784))


### Bug Fixes

* **ci:** pick up the cf production-build and diagnostics fixes (code-foundry v1.37.2) ([#2036](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2036)) ([3647297](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3647297acd8171ec8f361e151823a2dae5105d82))

## [2.2.1](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v2.2.0...smashers-v2.2.1) (2026-09-23)


### Maintenance

* share feature flag parsing between apps via @nl/ui ([#2022](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2022)) ([bddae88](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bddae882ce20e47a76bbf06e62da2d20478aabf2))

## [2.2.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v2.1.0...smashers-v2.2.0) (2026-09-22)


### Features

* **assets:** serve website media from the CDN ([#2011](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2011)) ([3f0e354](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3f0e3548739f00f14a311599f8b537f65de1b218))

## [2.1.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v2.0.0...smashers-v2.1.0) (2026-09-22)


### Features

* **build:** self-hosted turbo remote cache on Cloudflare + cached deploy builds ([#2007](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2007)) ([6bd036b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6bd036bd5112d45ee851019ded39cf9d4ab3b3d3))

## [2.0.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.15...smashers-v2.0.0) (2026-09-21)


### ⚠ BREAKING CHANGES

* migrate all apps from Vercel to Cloudflare Workers ([#1996](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1996))
* **lint:** adopt strict @shadcn/lint, Kobalte primitives, and React-era cleanup ([#1961](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1961))
* migrate monorepo from React to SolidJS ([#1955](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1955))

### Features

* **a11y,e2e:** axe sweep, app browser E2E, visual baselines, and the M5.5–M5.8 audits ([#1923](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1923)) ([4dc7c1d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4dc7c1d44991e8d5d0e0669f9b2def10c63fb8c6))
* **analytics:** unify the web-vitals payload and gate telemetry to production ([#1919](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1919)) ([ec77480](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ec77480181f9e90bbbb2f2eeb19a42e881297763))
* **app:** migrate from Next.js to TanStack Start ([#1870](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1870)) ([5576b04](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5576b04272582a000fc996770ef79e5fa6f257d2))
* **benchmarks:** unified Lighthouse harness, cache contracts, and the budget gate ([#1920](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1920)) ([416a00f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/416a00fad88b45d8a3469b242e51a0e2a36f963c))
* migrate all apps from Vercel to Cloudflare Workers ([#1996](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1996)) ([2f7fa04](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2f7fa0485e91a371d4d26dc93ad5e1a7bc1732f5))
* migrate monorepo from React to SolidJS ([#1955](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1955)) ([1e54f2c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1e54f2c1c1b4460f9711fa09b485dbebac29afa1))
* migrate public degen assets from AWS S3 to Cloudflare R2 ([#1953](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1953)) ([2d23882](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2d2388286e5edda283df8f031424c679eecaa43c))
* **smashers:** M5.6 complete audit — SSR auth surfaces, cache policy, sitemap truthfulness, dialog wiring ([#1931](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1931)) ([cd1caac](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cd1caacbeb32ddc187639ef3d28165d8e912eb1b))
* **smashers:** migrate from Next.js to Astro SSR without next-auth ([#1869](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1869)) ([fd81af2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/fd81af23cb791bf8db3ebf6bf4e1016638dca2a8))
* **smashers:** pin store-link vars + guard the worker runtime env contract ([#2001](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2001)) ([c0308e1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c0308e11fd330333bb1efa9b214e38f0c556942e))


### Bug Fixes

* app-route-cleanup-audit-comments ([#1940](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1940)) ([6cf99ad](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6cf99ada8d2b413f525b0a8ffc62ef2ac8a16b7a))
* **app,smashers:** keep controlled dialog open props reactive ([#1959](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1959)) ([3d8d52c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3d8d52c454173580e60577dfe4464a4cd706b648))
* **ci:** replace bunx-chained install command for Vercel builds ([#1995](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1995)) ([aa54a01](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/aa54a01d0a1616a551ef011aea5e5394ed975934))
* **fonts:** declare the shared faces once and repair web's special-face drift ([#1893](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1893)) ([3eda7c5](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3eda7c5d2ac90b153236ed315cc737a8ef45f0fc)), refs [#1887](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1887)
* **global:** clean Nifty World routes and audit comments ([#1938](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1938)) ([0739b8e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0739b8e5ea8813681aecb08df1898335af6c6a44))
* **image:** resolve preload import shadowing and remove dead test code ([#1898](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1898)) ([a4d24f5](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a4d24f57f6dc6ae113df92df02b160d52c129c4a))
* **seo:** consolidate docs on the apex /docs surface and clean sitemaps ([#1976](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1976)) ([cbbc094](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cbbc094c1fc46f9056d95a212c7ef60e6429298a))
* **smashers:** preserve accessible auth interactions ([#1997](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1997)) ([9d08afb](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9d08afb4a7ad441331b513fce6cb398c6df28513))
* **smashers:** repair the runtime regressions from the Astro migration ([#1874](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1874)) ([b2a2bff](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b2a2bff519ef9ac877807cc5536c7881f5fbfe2f))
* **smashers:** serve server-emitted assets (restores web fonts) ([#2002](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2002)) ([e9b0445](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e9b0445c8982686b56271a14e6a81fb9e01d4260))
* **web:** scope responsive hero preload ([#1941](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1941)) ([1a57c6d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1a57c6db08c9ac31ecb5f9fd30d9c6034199a3cf))


### Performance

* complete M5 follow-up audit ([#1943](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1943)) ([7a79f14](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7a79f14bb2e27701317fc97c59da1caeddb31bc2))
* post-migration modernization pass across web, smashers, and app ([#1946](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1946)) ([d462b8b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d462b8b2a0d09ab21b69edba1e8e8714f0387b3a))
* **smashers:** deliver the home-page animations as video ([#1907](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1907)) ([010973d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/010973d7c1784e485dd835cd90304c6218f6a37e))


### Maintenance

* **astro:** adopt the shared app config and Astro tsconfig base ([#1896](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1896)) ([dd2d546](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/dd2d546183e2dcc8d668ac4f61c11c04a5098716)), refs [#1888](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1888)
* **images:** share the image attribute contract across surfaces ([#1905](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1905)) ([0ca7745](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0ca7745350736df945cd39f77cf8acfbc79da08f)), refs [#1836](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1836)
* **lint:** adopt strict @shadcn/lint, Kobalte primitives, and React-era cleanup ([#1961](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1961)) ([d08c29f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d08c29f96cce9fa51f30ab082c68d3415a0d7500))
* **smashers:** resolve astro:assets through a gated Vercel image service ([#1949](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1949)) ([17af156](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/17af1568b02a0b9283eaef594cb62e7e3e15f9b1))
* **telemetry:** share the activation primitive and container loader ([#1897](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1897)) ([66f28cf](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/66f28cf8239433c91e81819843b0acbb7edbd52e)), refs [#1889](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1889)

## [1.0.15](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.14...smashers-v1.0.15) (2026-09-09)


### Maintenance

* **app:** consolidate search filtering and optimize hot-path utils ([#1576](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1576)) ([f567d90](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f567d90b08286070a8f8770764eda1cf4a5eca15))

## [1.0.14](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.13...smashers-v1.0.14) (2026-08-28)


### Bug Fixes

* **build:** stabilize app bundler paths ([31f0082](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/31f0082d2e0f0601f8fb6da675c37ba0517471c6))
* restore grouped web and app visuals ([a744026](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a74402659fcb9f9e8f5fe1ee6c36cd9b6a2cee3b))


### Performance

* **css:** exclude test sources from app scans ([0c8ef0f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0c8ef0f2ec7503ad4dc1d808c77e3b508a02bcec))
* **navigation:** avoid background route prefetch ([4d2f627](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4d2f6276e11c813343ac857b8219a4ed5b146df6))
* **navigation:** avoid unnecessary external and profile prefetch ([992b1b4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/992b1b4a01245114fdfb64551269019ece284d87))
* **smashers:** defer below-hero console backdrop ([0ed391b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0ed391ba2385794dba5a6b269cccac9b3fcc1bbb))
* **smashers:** defer party modes animation ([38f6dfc](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/38f6dfce8602a1063d21aaeffc7fd7f0a0d917e9))
* **web:** defer below-hero console video activation ([e2cd14c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e2cd14c4745b004b04c28a05459286cffe488974))
* **web:** optimize deferred roadmap media ([aec33d7](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/aec33d768931f8bee3653613b8a830ab6694aced))

## [1.0.13](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.12...smashers-v1.0.13) (2026-08-25)


### Maintenance

* promote validated staging tree ([0404ede](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0404ede7a3346822f3de35be644e43cb59513f17))

## [1.0.12](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.11...smashers-v1.0.12) (2026-08-25)


### Performance

* **config:** promote shared Sentry build options ([7160070](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/71600705ef52ff9bae5cc9b6dd65f3ba15b84cb1))

## [1.0.11](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.10...smashers-v1.0.11) (2026-08-24)


### Performance

* **images:** deduplicate responsive candidates ([2c21643](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2c2164363f040817b4219608f52084a43b1a6380))

## [1.0.10](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.9...smashers-v1.0.10) (2026-08-24)


### Maintenance

* **deps:** bump the npm-dependencies group across 1 directory with 2 updates ([#1104](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1104)) ([f611091](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f611091b45e1302ff7fa07a915a5e12fc2da2db2))

## [1.0.9](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.8...smashers-v1.0.9) (2026-08-23)


### Performance

* **build:** reuse Turbopack cache across worktrees ([77c491f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/77c491f8a860397b341e6eaad85fd6951ca88450))

## [1.0.8](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.7...smashers-v1.0.8) (2026-08-22)


### Performance

* **smashers:** split PlayFab route imports ([#1000](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1000)) ([1f91e2e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1f91e2ed942875e6c529a083526ab569dde2293c))

## [1.0.7](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.6...smashers-v1.0.7) (2026-08-22)


### Performance

* **smashers:** optimize party modes poster delivery ([#958](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/958)) ([ee4261a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ee4261aa4b257b4d5bbf7acc2bbeb8233846ffc5))

## [1.0.6](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.5...smashers-v1.0.6) (2026-08-22)


### Performance

* **build:** remove stale Next TypeScript CLI toggle ([#954](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/954)) ([a6d134a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a6d134a5ca728fb7c1b4e1545557ec35a3587498))

## [1.0.5](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.4...smashers-v1.0.5) (2026-08-22)


### Bug Fixes

* **ci:** control hosted feature branch spend and staging realignment ([27de2c1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/27de2c1b035b68ce2e9767532f02c04452fbe1e5))


### Performance

* **app:** remove private icon registry callers ([#577](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/577)) ([3282114](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3282114c0952dc134931eab4e9bee7beaf641f50))
* **app:** slim public route shell ([#513](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/513)) ([12eced5](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/12eced5750ac202ac0d080dd21f653c80b56539e))
* defer console game client boundary ([#485](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/485)) ([9754bba](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9754bba581b67a8398c9a3acb1af2b6ee5dd2fbc))
* defer marketing sections below the fold ([#491](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/491)) ([bcc90a8](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bcc90a87b0b41c3918423e7a0c43e2d7908b5bf9))
* defer shared analytics loading ([#484](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/484)) ([15f84af](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/15f84afa2aa243d243374887631e21f6f77044db))
* defer shared Sentry client SDK ([#474](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/474)) ([974021c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/974021cfe5ea63396ca24ac4a22b9bb32aa148c8))
* defer shared Sentry initialization and route loading ([21203df](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/21203dfdfc659868bd8355e0ac529b57171d41df))
* enable incremental marketing app builds ([9eecdea](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9eecdeaad1aebc95516e368ee19e4d4970fa7996))
* narrow production sentry source maps ([14987a2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/14987a224703313685632eb71a4b45ac2d251a5e))
* reduce initial media and route payloads ([#911](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/911)) ([f74a41b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f74a41b419f797a5a8170fa78adeebfd8d9d6602))
* reduce shared app and website runtime cost ([#462](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/462)) ([f311471](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f311471139733ba4ca20b1e95aa6d999cd800884))
* share Smashers video asset ([#558](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/558)) ([2c3f6ce](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2c3f6cedb4d50ca445ed95636d5ead88b76eac4b))
* slim Smashers public shell ([cc7c07c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cc7c07c928d365dce2cafa3d4249021057e6bf45))
* **smashers:** code split login route ([#518](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/518)) ([2fb4060](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2fb40605f056568e81181e5b4356ecca9688ca66))
* **smashers:** code split profile route ([#517](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/517)) ([05a5a61](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/05a5a6141ee4ba8618047a1a7756032b71414043))
* **smashers:** defer auth providers until route load ([60f34b4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/60f34b45e8ede1c96bf0990b354800cb636f518a))
* **smashers:** defer homepage modal bundles ([#525](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/525)) ([fa9f5da](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/fa9f5dad1fde7cfe986caedb10d0128ff305fa36))
* **smashers:** defer PlayFab auth form ([37523b6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/37523b67eaa8f32839c3d06238a8f76c719175cb))
* **smashers:** serve animated WebP assets with GIF fallbacks ([#538](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/538)) ([aba288d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/aba288dfe3ca7a6f308eb12d52ce1e5a5e11682c))
* **smashers:** server-render static sections and defer media ([#464](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/464)) ([294c08e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/294c08e7750d1005e417f495ec90c797d6f4011e))
* **smashers:** slim deferred marketing sections ([#549](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/549)) ([c12849e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c12849e5fdac3872d59f0e705f422c5d24460e96))
* **smashers:** slim shared back icon graph ([#575](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/575)) ([6de6f59](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6de6f59401e40e27e915472ce2505a65666fd9e6))
* **ui:** scope font preloads by app theme ([#533](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/533)) ([265b2b1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/265b2b123ae0eddeba7faae16b23ff8ad2cc3c33))


### Maintenance

* promote staging Next build optimization to main ([6037f6d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6037f6da52e7ce13b18d34a63d796e55a45e967b))
* promote staging to main ([e0bbf03](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e0bbf03b70e80750b523a0da964b27d6a8ea6e8f))
* promote staging to main ([3569fbc](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3569fbc6b83bd1aa419a5d61be2d61d79b587c8f))
* promote staging to main ([c183e71](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c183e714e695628c9c9fe9fe65ed2b9b827a35fb))
* promote staging to main ([99c3dc1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/99c3dc1853c41ca147a1ba198e761172b5516260))
* promote staging to main ([9e3cef2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9e3cef2ca40bcb76fe54e9f24d582bd122ce5d4f))
* promote staging to main for GLTF NFTL hotfix ([b66c5f9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b66c5f9af80715e267f7925b3fd5793721bccbc1))
* promote staging to main for release ([887a71b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/887a71b0383d763925a9065cf6af548bb7e11211))
* re-align staging with main ([#544](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/544)) ([22b607b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/22b607b28fa18684ef5da15e3b24bfb6acec5549))
* **smashers:** reuse shared action button ([#603](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/603)) ([ead0f02](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ead0f02955b9c57cd7e84bdd91e355ca5a56cfcd))
* sync original staging content to main ([#901](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/901)) ([17415b6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/17415b6e4913a4c60c435b33cbfb69eb67d6fd20))
* **ui:** reuse shared retry button ([#602](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/602)) ([048fcb1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/048fcb18d25c6a8f714377cedb402d30b6ce5979))

## [1.0.4](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.3...smashers-v1.0.4) (2026-08-10)


### Maintenance

* promote tested staging tree to main ([5b82877](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5b8287785a21b2892241a67420ab13ca283dfb87))

## [1.0.3](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.2...smashers-v1.0.3) (2026-08-09)


### Bug Fixes

* sync-local-commits-to-staging ([#371](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/371)) ([37d95fb](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/37d95fba2daf7c0972eec715fea7ee32e1ea0c0e))


### Maintenance

* extract shared degens page logic and remove dead console output ([#379](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/379)) ([92ec323](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/92ec323cef0b9054015f9e2214407beabb91ebb1))

## [1.0.2](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.1...smashers-v1.0.2) (2026-08-07)


### Maintenance

* drop-mui-support ([#360](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/360)) ([cf09198](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cf0919857ea50424d4dc70f721238aa209abd46b))

## [1.0.1](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/smashers-v1.0.0...smashers-v1.0.1) (2026-08-02)


### Bug Fixes

* exclude test files from type-check (bun:test not tsc-resolvable) ([05acfaa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/05acfaa55cd7ed357c9e4f6927a4d0588d74f17d))
* harden CI for clean checkouts ([a78ae3d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a78ae3dabd57ca62f78c18a9ed523c029b6822ae))
* restore workspace:* protocol and pin react-unity-webgl to v8.8.0 in apps/app ([0b28131](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0b28131527d2284ea55a9b497f2786fed4984806))
* **test:** import describe/expect/it in 000-setup-dom copies ([d77db3a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d77db3a1a653abcf13528c3db1154b5ce48c764c))


### Documentation

* add Vercel env connect/sync instructions to README ([4f34954](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4f34954365497fed42f06e279f33a29fe3e75eba))


### Tests

* add coverage for preloader-base (+90%) and gas.ts (+25%) ([#282](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/282)) ([5fd7249](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5fd7249aaa9150c72e0b24a03f8fb61a18fa439f))
* bun 1.4.0 + happy-dom per-file registration infra ([72e2d33](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/72e2d33fb8ecca9c7955b1bf3e7608ada8cb31bd))
* fix 6 failing tests + run CI with --isolate ([11c1c42](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/11c1c42c1abb1fa6476a0af7a47dc5f3072a923a))
* fix bun:test migration — mock.module timing, spyOn, navigator ([7fcbe33](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7fcbe33acc75459c88c7219ccb5b4cdb6624635e))
* fix happy-dom double-registration + window access ordering ([a876c94](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a876c94185d2f9b41e8566fd798b65235f34e2b7))
* purge @testing-library/jest-dom — all assertions now bun-native ([a20778f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a20778f170c84e29286a7fca678c7534104a746a))
* split and expand coverage ([#335](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/335)) ([238d76b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/238d76b62da7e1e1089e51e5ce7beca2bbd6e04a))
* standardize monorepo testing and CI ([dad0659](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/dad0659a1dd5d940de7d6c8455479f4f756e175f))
* standardize monorepo testing and CI ([4aea8f6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4aea8f6fd7a253603155f8a4e12bb53a39ec6998))
* standardize workspace runners on bun ([47db8f6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/47db8f6164cbf4fa8ac5e7f8baa2e746dcd301a5))


### CI

* mise-based 2-job CI (quality + test) ([514e489](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/514e489593ac5bec64dd176d70743bbcc561e777))
* trigger re-run after lint + describe-import fixes ([75810c4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/75810c43a802c855bf7371b680b91f23b5d40cae))


### Maintenance

* align repository with shared template ([1722262](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/17222629d80b1bb2c68a6968fcfb4665ff363b16))
* daily code improvements — dead code removal, debug log cleanup ([#327](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/327)) ([c31a384](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c31a3846e4e316241d16317e7b7b804883c6a4c3))
* daily code improvements — dead code removal, debug log cleanup ([#331](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/331)) ([9a9abb3](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9a9abb39f18c967e21093aa2a3f527609680dac8))
* daily code improvements — dead code removal, debug log cleanup, bug fix ([#324](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/324)) ([7e2fa94](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7e2fa94de12c9827e040a1c483bce41b95daa03e))
* **deps:** merge auto dependency bump to main + fix 26 test failures ([3650d19](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3650d19462fcd17c941470432786657e482bb72b))
* **deps:** update frontend dependencies and Vercel gate ([#333](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/333)) ([5e3b5dd](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5e3b5dda3095c8d57a9ae6061965d4cf5129cb94))
* **deps:** weekly update ([0889db6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0889db6360837a66b3188677e93f762e5b5a9c2d))
* staging → main release — CI trigger update + 22 commits ([#292](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/292)) ([f8553fc](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f8553fce1eaf24de67ed92a04389416a983d38f1))
* update all dependencies to latest ([#281](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/281)) ([a23baf1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a23baf1e04076427bffd78d1aa07e54b9b9d84cd))
* upgrade dependencies to latest minor/patch versions ([dbe90f2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/dbe90f2f41f90d512c4ce59e944e2c279f1bfce2))
* upgrade dependencies to latest minor/patch versions ([6b25e02](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6b25e02ea0d5a3b143cfe77d25aa8b18ca9841ce))
* upgrade low-risk major versions (syncpack 15, lint-staged 17, @types/node 26, lucide-react 1) ([bee48a4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bee48a4c59b446bcf59d28d37f40b1c0b522440b))
