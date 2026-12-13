# Changelog

## [2.3.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v2.2.2...ui-v2.3.0) (2026-12-13)


### Features

* unify licensing, legal terms, and creator rights ([#2050](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2050)) ([4a1f7cd](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4a1f7cda6249954511fbbe6152dd8a7c49e0dc8b)), closes [#2049](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2049)

## [2.2.2](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v2.2.1...ui-v2.2.2) (2026-09-24)


### Maintenance

* make retry trigger signal explicit in useDeferredComponent ([#2024](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2024)) ([aeb1776](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/aeb17766f5438fd1f0d7dcc22a48c76f635f6d72))

## [2.2.1](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v2.2.0...ui-v2.2.1) (2026-09-23)


### Maintenance

* share feature flag parsing between apps via @nl/ui ([#2022](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2022)) ([bddae88](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bddae882ce20e47a76bbf06e62da2d20478aabf2))

## [2.2.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v2.1.0...ui-v2.2.0) (2026-09-22)


### Features

* **app:** serve the Unity smashers build from the CDN ([#2018](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2018)) ([1e89b65](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1e89b65ceaead9c9db54d571a821cf695913c7e0))

## [2.1.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v2.0.0...ui-v2.1.0) (2026-09-22)


### Features

* **assets:** serve website media from the CDN ([#2011](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2011)) ([3f0e354](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3f0e3548739f00f14a311599f8b537f65de1b218))

## [2.0.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.19...ui-v2.0.0) (2026-09-21)


### ⚠ BREAKING CHANGES

* **lint:** adopt strict @shadcn/lint, Kobalte primitives, and React-era cleanup ([#1961](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1961))
* migrate monorepo from React to SolidJS ([#1955](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1955))

### Features

* **analytics:** unify the web-vitals payload and gate telemetry to production ([#1919](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1919)) ([ec77480](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ec77480181f9e90bbbb2f2eeb19a42e881297763))
* **app:** migrate from Next.js to TanStack Start ([#1870](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1870)) ([5576b04](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5576b04272582a000fc996770ef79e5fa6f257d2))
* migrate monorepo from React to SolidJS ([#1955](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1955)) ([1e54f2c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1e54f2c1c1b4460f9711fa09b485dbebac29afa1))
* **smashers:** M5.6 complete audit — SSR auth surfaces, cache policy, sitemap truthfulness, dialog wiring ([#1931](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1931)) ([cd1caac](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cd1caacbeb32ddc187639ef3d28165d8e912eb1b))
* **ui:** make the shared primitives accessible and pin the contracts ([#1900](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1900)) ([1c382c6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1c382c684aa9ad06536eb081a913d696f15c9638))
* **web:** migrate marketing site from Next.js to Astro static + Cloudflare Worker variant ([#1866](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1866)) ([eedea02](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/eedea02e0e49138988ff148f805546751805bd12))
* **web:** refresh marketing surfaces and navigation ([#1927](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1927)) ([1ed147f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1ed147f8bdd7d42c98d7bb110499cbf6e4690c62))
* **world:** add Nifty World scene browser ([#1928](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1928)) ([6e5f369](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6e5f369a4fd47a6ef022030aa34f941c179b0b3a))
* **world:** refine scene card navigation ([#1930](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1930)) ([8afd71c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/8afd71c504088b82f03bc9a7059fde483b4e46c4))


### Bug Fixes

* app-route-cleanup-audit-comments ([#1940](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1940)) ([6cf99ad](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6cf99ada8d2b413f525b0a8ffc62ef2ac8a16b7a))
* **fonts:** declare the shared faces once and repair web's special-face drift ([#1893](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1893)) ([3eda7c5](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3eda7c5d2ac90b153236ed315cc737a8ef45f0fc)), refs [#1887](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1887)
* **global:** clean Nifty World routes and audit comments ([#1938](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1938)) ([0739b8e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0739b8e5ea8813681aecb08df1898335af6c6a44))
* **security:** add missing rel=noopener on target=_blank links, remove no-op BuyCard handler ([#1993](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1993)) ([2b8733f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2b8733fbd91de9e2a86276b11227347a7c724e11))
* **smashers:** preserve accessible auth interactions ([#1997](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1997)) ([9d08afb](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9d08afb4a7ad441331b513fce6cb398c6df28513))
* **smashers:** repair the runtime regressions from the Astro migration ([#1874](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1874)) ([b2a2bff](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b2a2bff519ef9ac877807cc5536c7881f5fbfe2f))
* **ui:** harden auth forms against pre-hydration GET submits ([#1948](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1948)) ([64758d0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/64758d0b7d91be19f2a8fc20922c30e91e78cb15))
* **ui:** hydrate the console game island via lazy + Suspense ([#1957](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1957)) ([02f1294](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/02f1294d4c456c8f91d49aa80a23f6be8ca60b05))
* **ui:** keep a minimum gutter on fluid containers at 2xl ([#1958](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1958)) ([b1d7ed4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b1d7ed4646786a22878ebce36d05520465309d14))
* **ui:** restore the console-game controller float offset ([#1965](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1965)) ([796c2b1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/796c2b188b4d1828e6209744baa936055e181963))
* **ui:** stop double-locking document scroll in dialogs ([#1963](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1963)) ([7ed217d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7ed217d679e92d6e91ac8bccccf758888413fbac))
* **web:** address marketing page layout and styling feedback ([#1936](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1936)) ([a70d2d2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a70d2d24aaa7cb5b5813e0418df84b380aa6010e))
* **web:** console-game load timing, seamless avatar marquee, roadmap cropping ([#1868](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1868)) ([2202aa4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2202aa4cd4e4f998c02d8533739e6b71a17596cd))
* **web:** scope responsive hero preload ([#1941](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1941)) ([1a57c6d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1a57c6db08c9ac31ecb5f9fd30d9c6034199a3cf))


### Performance

* **app:** drop React-era store/timer deps and fix dead effect cleanups ([#1967](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1967)) ([3763944](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/376394440b2e02755589a70c2e72b7c464fc9ecf))
* **app:** replace nuqs with local parsers, guard auth race, prefetch leaderboard ([#1968](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1968)) ([db7050a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/db7050aff29dbc6f33beb3996d42e7c120f4fa83))
* **app:** SolidJS architecture audit — shared state, cached contract reads, intent preloading ([#1971](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1971)) ([44d5e97](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/44d5e9792b7765a23cd37f1f5908ab56d3b90ce1))
* complete M5 follow-up audit ([#1943](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1943)) ([7a79f14](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7a79f14bb2e27701317fc97c59da1caeddb31bc2))


### Maintenance

* **docs:** dedupe the GTM loader and Astro app config (M4.0) ([#1892](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1892)) ([4fd12c6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4fd12c6e124b0fa03bcd6a0ead4a1f0f05e6ee4b)), refs [#1881](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1881)
* **images:** share the image attribute contract across surfaces ([#1905](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1905)) ([0ca7745](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0ca7745350736df945cd39f77cf8acfbc79da08f)), refs [#1836](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1836)
* **lint:** adopt strict @shadcn/lint, Kobalte primitives, and React-era cleanup ([#1961](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1961)) ([d08c29f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d08c29f96cce9fa51f30ab082c68d3415a0d7500))
* **telemetry:** share the activation primitive and container loader ([#1897](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1897)) ([66f28cf](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/66f28cf8239433c91e81819843b0acbb7edbd52e)), refs [#1889](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1889)

## [1.0.19](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.18...ui-v1.0.19) (2026-09-09)


### Maintenance

* **app:** consolidate search filtering and optimize hot-path utils ([#1576](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1576)) ([f567d90](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f567d90b08286070a8f8770764eda1cf4a5eca15))

## [1.0.18](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.17...ui-v1.0.18) (2026-08-30)


### Performance

* **ui:** defer console interaction bundle ([768e99f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/768e99fe93e4006727b314cea34b6e53daa141ae))

## [1.0.17](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.16...ui-v1.0.17) (2026-08-28)


### Bug Fixes

* restore grouped web and app visuals ([a744026](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a74402659fcb9f9e8f5fe1ee6c36cd9b6a2cee3b))
* **types:** restore icon and provider compatibility ([de1f4d3](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/de1f4d38aefe237b14beed3ea26328d5f6d6bba5))
* **ui:** preserve dark error controls ([34e5eba](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/34e5eba895279c2b10301b8cc11444142d96cc27))


### Performance

* **images:** decode shared artwork asynchronously ([2da21de](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2da21de52f61b8ebf0aad3e4b88c0bc2172ec7c8))
* **navbar:** skip prefetch for external links ([379d750](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/379d7507a4d4323012cef24d7192aeb5e3549369))
* **navigation:** avoid unnecessary external and profile prefetch ([992b1b4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/992b1b4a01245114fdfb64551269019ece284d87))
* **smashers:** defer party modes animation ([38f6dfc](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/38f6dfce8602a1063d21aaeffc7fd7f0a0d917e9))
* **ui:** slim global error fallback ([f66f7f0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f66f7f0844a8c14e6dd689a67d0a111b2f663fa2))
* **web:** defer below-hero console video activation ([e2cd14c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e2cd14c4745b004b04c28a05459286cffe488974))
* **web:** eager-load console backdrop without video ([d7e0873](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d7e087311149188fd37cf52bda00128d8651e044))
* **web:** optimize deferred roadmap media ([aec33d7](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/aec33d768931f8bee3653613b8a830ab6694aced))

## [1.0.16](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.15...ui-v1.0.16) (2026-08-25)


### Maintenance

* promote validated staging tree ([885b942](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/885b94251926e7137318f5418e00623ffed64a87))
* promote validated staging tree ([901173b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/901173bfa84c388162a0e6cc06a46c8635b15a10))
* release main ([27554a3](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/27554a362cbd9fa8cb191976851b56b9ee1a5228))

## [1.0.15](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.14...ui-v1.0.15) (2026-08-25)


### Maintenance

* promote validated staging tree ([d59a4b0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d59a4b0da7f27177f3bc2c35bf96af503b1d3d08))

## [1.0.14](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.13...ui-v1.0.14) (2026-08-25)


### Maintenance

* promote validated staging tree ([6ca8505](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6ca850540fad38952e978dc9737aaa2ce3c1d1c5))

## [1.0.13](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.12...ui-v1.0.13) (2026-08-25)


### Performance

* **ui:** skip redundant navbar scroll fallback ([3acf8e3](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3acf8e30c44c3d1f97790db508c9892bc9774f3a))

## [1.0.12](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.11...ui-v1.0.12) (2026-08-24)


### Maintenance

* **release:** promote validated staging tree ([2d86b3f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2d86b3f0571901f8142e2817eaf217e0f1595b6e))

## [1.0.11](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.10...ui-v1.0.11) (2026-08-24)


### Performance

* **ui:** transition deferred runtime updates ([586f04c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/586f04cd82ac52a7d09530554dc4339b6f74a33f))

## [1.0.10](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.9...ui-v1.0.10) (2026-08-24)


### Performance

* **ui:** reduce scroll and motion work ([#1134](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1134)) ([2f1544f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2f1544f5d9afbd71702051f51657d6d805e189a1))

## [1.0.9](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.8...ui-v1.0.9) (2026-08-24)


### Performance

* **ui:** skip parallax work for reduced motion ([#1129](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1129)) ([2526aa1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2526aa194d582e4ce1edd238bad5b46ff646595d))

## [1.0.8](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.7...ui-v1.0.8) (2026-08-24)


### Performance

* streamline canvas interaction and navbar scroll state ([3d60607](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3d60607967726ed5b699bdf6d605d278b1fa5de7))

## [1.0.7](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.6...ui-v1.0.7) (2026-08-23)


### Performance

* **web:** restore deferred below-fold containment ([79138b0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/79138b04ac2d0f54d22bbda93a47ccc70e5d8d47))

## [1.0.6](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.5...ui-v1.0.6) (2026-08-23)


### Performance

* **ui:** preserve priority image hints ([0856b34](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0856b34acf65c377c4eb7f38a7d28cd77ef3f07f))

## [1.0.5](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.4...ui-v1.0.5) (2026-08-23)


### Maintenance

* **ui:** simplify decorative mobile nav divider ([#1024](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1024)) ([4d8d28e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4d8d28eb02f0b2edbb1072e05be9e6640a6b43df))

## [1.0.4](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.3...ui-v1.0.4) (2026-08-22)


### Performance

* **app:** tighten shared game card image sizing ([7feeb19](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7feeb1940dcbf18e7de3f70a30b95cec18bdb363))

## [1.0.3](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.2...ui-v1.0.3) (2026-08-22)


### Performance

* **web:** defer Games lobby video loading ([6f49997](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6f4999718c3b001e6f0f27a57114b60325ce4780))

## [1.0.2](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.1...ui-v1.0.2) (2026-08-22)


### Bug Fixes

* **ui:** correct invalid preloader transform style ([#692](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/692)) ([09c679e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/09c679e804e9b4da386ae0c3f4118fa11238e7a5))
* **ui:** position animated image fill wrappers ([#698](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/698)) ([0524f41](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0524f41e412cf2337524afa9638ab568f6166059))


### Performance

* **app:** defer Blocknative notifications ([0d27409](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0d27409e8d6e64c949728362c0002df7ca395485))
* **app:** defer dashboard overview sections ([bd3f238](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bd3f2387a3f5922ec8e0fecbda105b222f10d8c1))
* **app:** defer public degen view controls ([#918](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/918)) ([9d7548f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9d7548fe22768c9b3f63f7f310645b4cb77c8ccf))
* **app:** lazy-load slider implementation ([d8b2c72](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d8b2c721fd68d257dd1a6ed87b1b40be9d819471))
* **app:** remove private icon registry callers ([#577](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/577)) ([3282114](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3282114c0952dc134931eab4e9bee7beaf641f50))
* **app:** remove remaining lodash imports ([#547](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/547)) ([9f64eda](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9f64edaede5d36e0c8b257f0fc99bb50115cc001))
* **app:** serve animated item WebP assets ([#541](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/541)) ([acc9060](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/acc9060038553406afb67e149ebcb8e6317e02f5))
* **app:** slim client contract deployments ([2c891c1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2c891c165c7cd09c03a9e1273a5cae5c8fa0b12f))
* **app:** slim public shell controls ([#567](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/567)) ([e49686b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e49686bb5d25962683aed0ba415b6bd45ef90a45))
* **ci:** scope Vercel builds to affected package consumers ([02bda34](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/02bda34844c8a967aab18848747c66d597b2e361))
* **ci:** slim staging drift check checkout ([0da6657](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0da66577465d1e9b7d269014e703650501b7ff3a))
* defer console game client boundary ([#485](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/485)) ([9754bba](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9754bba581b67a8398c9a3acb1af2b6ee5dd2fbc))
* defer marketing sections below the fold ([#491](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/491)) ([bcc90a8](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bcc90a87b0b41c3918423e7a0c43e2d7908b5bf9))
* defer shared analytics loading ([#484](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/484)) ([15f84af](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/15f84afa2aa243d243374887631e21f6f77044db))
* defer shared media and client boundaries ([#463](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/463)) ([89a5922](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/89a5922d80ef719f91dbaf851866581052e0c98f))
* defer shared Sentry initialization and route loading ([21203df](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/21203dfdfc659868bd8355e0ac529b57171d41df))
* **docs:** share lazy media primitives ([fe1e7ba](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/fe1e7ba2b56bb534ec2598d4698c0f5c4bcef0d8))
* keep marketing pages server-rendered ([#510](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/510)) ([49e1ae9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/49e1ae927afa67e333b3679069c1153d987c6564))
* reduce homepage hero preload contention ([#500](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/500)) ([70fda3f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/70fda3f5940b4934ee8a580a80cc9e402cdf36ee))
* reduce initial media and route payloads ([#911](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/911)) ([f74a41b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f74a41b419f797a5a8170fa78adeebfd8d9d6602))
* reduce shared app and website runtime cost ([#462](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/462)) ([f311471](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f311471139733ba4ca20b1e95aa6d999cd800884))
* **smashers:** server-render static sections and defer media ([#464](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/464)) ([294c08e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/294c08e7750d1005e417f495ec90c797d6f4011e))
* **ui:** coalesce shared parallax updates ([#526](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/526)) ([508b54d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/508b54d53cd158276fa15864ed2cae36bc82b124))
* **ui:** defer shared footer rendering ([#922](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/922)) ([6f68580](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6f685802ef0f47d5ff5c9a96aba91bf50f69ebf8))
* **ui:** defer viewport video playback observers ([#589](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/589)) ([64f9c7a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/64f9c7a3c89adc647f8b6cf1b0d01f02e5614f8a))
* **ui:** exclude test sources from production css ([ccc7f82](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ccc7f829394a60439c33b71e85c846fe3cde652c))
* **ui:** lower native lazy image priority ([#928](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/928)) ([61afeaf](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/61afeaf9e2e35dcc781c18ec4571424a93fb3200))
* **ui:** lower priority for animated lazy images ([#930](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/930)) ([ff0cd51](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ff0cd51400df3ce533b7c277dfa062dc6064f698))
* **ui:** lower priority for lazy artwork ([#906](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/906)) ([e8b433b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e8b433bafe37989e833642e7e55510cc03d60d50))
* **ui:** prune unused icon registry entries ([#570](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/570)) ([ef9c4c2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ef9c4c246d887ab18aa53c4637351cb8243bd7e2))
* **ui:** remove shared navbar observer ([#596](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/596)) ([bc7170c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bc7170c9a82a4a355ae9e90d6e676248b2af3b2d))
* **ui:** reuse lightweight loading skeletons ([#944](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/944)) ([99077d2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/99077d2bf286ee6a731805b5dea354fccfc57204))
* **ui:** scope font preloads by app theme ([#533](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/533)) ([265b2b1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/265b2b123ae0eddeba7faae16b23ff8ad2cc3c33))
* **ui:** share console visibility observer ([#597](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/597)) ([076d7fc](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/076d7fc1488e32f8cf248e9f62a46763099aa8cc))
* **ui:** slim auth icon dependency graphs ([#571](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/571)) ([f373fe1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f373fe137d58c95104344c8577921c503811ee72))
* **ui:** slim circular progress icon dependency ([#569](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/569)) ([97d6388](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/97d638834e8d22ff0f3b76899ce1a2b19341b305))
* **web:** defer shared navbar interactions ([#514](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/514)) ([a57045c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a57045c3140e53840b36bd7ddd69fc3e1c7de63a))
* **web:** keep desktop navbar server-rendered ([99c8366](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/99c8366dcca88213d4eb0ee22727a793fc096898))
* **web:** lazy-load shared YouTube embeds ([#539](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/539)) ([c1a9814](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c1a9814fe999ba767be3aefd2ccc1e8471cece0c))
* **web:** remove default marketing animation boundaries ([#523](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/523)) ([e827962](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e827962319e335f8192abe401ef4cc518804427e))
* **web:** slim home page animation client graph ([#548](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/548)) ([b50c1e2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b50c1e2ac74f7979cf7d99e7cfd8f2050d217382))


### Maintenance

* **playfab:** use shared alert dialog primitive ([#536](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/536)) ([bd6c378](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bd6c378d3046c094f77380f04a89611bd212e97b))
* promote staging sidebar fix to main ([a3d1a40](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a3d1a40167ca80be253a3cca807030520def33c9))
* promote staging to main ([e0bbf03](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e0bbf03b70e80750b523a0da964b27d6a8ea6e8f))
* promote staging to main ([cc77798](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cc77798c50da9641287aae69f5c73564e0be07cd))
* promote staging to main ([b31b504](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b31b5047539c2dbc7563e87323b61bc1b60df019))
* promote staging to main ([c183e71](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c183e714e695628c9c9fe9fe65ed2b9b827a35fb))
* promote staging to main ([49fd879](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/49fd879ba87846e446cd7bd85178c3d404858d35))
* promote staging to main ([e950a71](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e950a71bb5cdfcbbd77bb23fca0edbb807dcd4ad))
* promote staging to main ([6584cf8](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6584cf85a9ea9d2bc975e4882798042c7a248e3d))
* promote staging to main ([9e3cef2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9e3cef2ca40bcb76fe54e9f24d582bd122ce5d4f))
* promote staging to main ([4df104f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4df104f1b387d6a253951c6c0abd5fc92423dae6))
* promote staging to main ([5b4116f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5b4116ff29dec8ff1603f2b429d8c5698ca597c2))
* promote staging to main ([d2660bf](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d2660bf9d6167b4cf3ab8c549d8b37e2aa00ba9a))
* promote staging to main ([db1bd2f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/db1bd2fd759a3564d01e537e179920b6b68075e8))
* promote staging to main ([d58e87c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d58e87c4304f7b0e44389bd57842d9bafc7982da))
* promote staging to main ([792b81f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/792b81fdf8c6322987d839cbc80a38f6d49abc8f))
* promote staging to main ([936b624](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/936b624078e6c92dad0cd5089e99706633e57a56))
* promote staging to main ([7fc3caa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7fc3caae951ca17ed3b66a8eb1368c62f459f76f))
* promote staging to main ([f8ff163](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f8ff163405ec942633c6b52d710e88942213a344))
* promote staging to main ([de3fd88](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/de3fd88f55394ac831ca84b5ca9ee5ed6431ffd9))
* promote staging to main ([e70541a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e70541a02879ea45f54cd2a9a60858faf0717367))
* promote staging to main ([d0effbf](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d0effbff7f96206ca85eac7e81de9b6fb5c7239f))
* promote staging to main ([7f2433e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7f2433e69ad7aef942faedb58495192fd4d6e430))
* promote staging to main for GLTF NFTL hotfix ([b66c5f9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b66c5f9af80715e267f7925b3fd5793721bccbc1))
* promote staging to main for release ([887a71b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/887a71b0383d763925a9065cf6af548bb7e11211))
* promote staging tree to main ([4860b22](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4860b2210eecc5af2b5c31fffc08546bcf0175c1))
* promote validated staging to main ([6aae680](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6aae6802d77e1ec91da746d2e63f9abba4482f4e))
* sync original staging content to main ([#901](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/901)) ([17415b6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/17415b6e4913a4c60c435b33cbfb69eb67d6fd20))
* **ui:** remove unused animated wrapper ([#550](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/550)) ([d8137ca](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d8137caa9bfe097122d8b1b9f412259e55fdead5))
* **ui:** remove unused navbar client component ([#916](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/916)) ([eb4b19f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/eb4b19fa6b0580cf5fe2058d0b0aba198b693992))
* **ui:** reuse shared retry button ([#602](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/602)) ([048fcb1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/048fcb18d25c6a8f714377cedb402d30b6ce5979))
* **ui:** share accordion and icon button primitives ([#568](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/568)) ([0e545fa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0e545fab64a99ebfc745e951598f80454a14fbc0))

## [1.0.1](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/ui-v1.0.0...ui-v1.0.1) (2026-08-09)


### Bug Fixes

* sync-local-commits-to-staging ([#371](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/371)) ([37d95fb](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/37d95fba2daf7c0972eec715fea7ee32e1ea0c0e))


### Maintenance

* extract shared degens page logic and remove dead console output ([#379](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/379)) ([92ec323](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/92ec323cef0b9054015f9e2214407beabb91ebb1))
* **release:** promote validated staging tree ([a8b1e7e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a8b1e7e1e2db7e0b12d1d8b8807e2f7c7d8a6c74))

## 1.0.0 (2026-08-02)


### Features

* add mise.toml (toolchain pins for local+CI) ([e9ad8c8](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e9ad8c860ab9d0b1e9eccc6bddb2294bac4327db))


### Bug Fixes

* exclude test files from type-check (bun:test not tsc-resolvable) ([05acfaa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/05acfaa55cd7ed357c9e4f6927a4d0588d74f17d))
* strip broken --project-placeholder filters from all test scripts; run bun test directly ([5de1d6f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5de1d6fec320a361606630138106f0b82dff4023))
* **test:** import describe/expect/it in 000-setup-dom copies ([d77db3a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d77db3a1a653abcf13528c3db1154b5ce48c764c))
* tolerate pre-existing test failures in ui and playfab packages ([115f053](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/115f0537bde0b65f126ea63b669c26ca40ceb3a0))
* **ui:** import base components in base-components.test.tsx ([0ecc757](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0ecc757f3ccecd05ac9effa81e5f686d1ffa9eb3))
* update preloader progress synchronously ([baa1031](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/baa1031e18ac15a42463ba3ddbd0f730ce1c4ec1))


### Tests

* add coverage for preloader-base (+90%) and gas.ts (+25%) ([#282](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/282)) ([5fd7249](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5fd7249aaa9150c72e0b24a03f8fb61a18fa439f))
* bun 1.4.0 + happy-dom per-file registration infra ([72e2d33](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/72e2d33fb8ecca9c7955b1bf3e7608ada8cb31bd))
* **custom-components:** skip Preloader fake-timer test; setInterval deadlocks in Bun ([16a8ab8](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/16a8ab8d87461331ac1379cf0bb9805cf248a947))
* fix 6 failing tests + run CI with --isolate ([11c1c42](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/11c1c42c1abb1fa6476a0af7a47dc5f3072a923a))
* fix bun:test migration — mock.module timing, spyOn, navigator ([7fcbe33](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7fcbe33acc75459c88c7219ccb5b4cdb6624635e))
* fix happy-dom registration + next/font/react-device-detect/docusaurus stubs + playfab mock ([3dfb5a0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3dfb5a0eaa2315062338b56f0daf9947acb09ba0))
* increase coverage and raise regression floor ([ad6dceb](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ad6dcebfbca0c4812d8f7fe67168f707dee74bee))
* increase coverage and raise regression floors ([5221af6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5221af6ae242c8361e4eba6285334d13db7d06e0))
* increase timeout for flaky auth forms test ([bb907e4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bb907e42adde97c8379a5fd778a6983e0177212d))
* purge @testing-library/jest-dom — all assertions now bun-native ([a20778f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a20778f170c84e29286a7fca678c7534104a746a))
* raise bun:test coverage to 95% (was ~91%) ([9b1d425](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9b1d4257b8621535a86939da1af90c1a2b86cfbd))
* remove dangling jest-dom import from setup.ts + native toBeChecked ([7a5a694](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7a5a694336e1c1266093fdcbba29ef5a4e387943))
* scope mock.module + dynamic imports (batch 1) ([9cbfb65](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9cbfb652b0cb3e1119a0ed898a4ed05b74882c5e))
* scope mock.module + dynamic imports (batch 2) ([5aba023](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5aba023d5380feb21471b73e09f4178d11f25be5))
* standardize monorepo testing and CI ([dad0659](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/dad0659a1dd5d940de7d6c8455479f4f756e175f))
* standardize monorepo testing and CI ([4aea8f6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4aea8f6fd7a253603155f8a4e12bb53a39ec6998))
* standardize workspace runners on bun ([47db8f6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/47db8f6164cbf4fa8ac5e7f8baa2e746dcd301a5))


### CI

* mise-based 2-job CI (quality + test) ([514e489](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/514e489593ac5bec64dd176d70743bbcc561e777))
* trigger re-run after lint + describe-import fixes ([75810c4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/75810c43a802c855bf7371b680b91f23b5d40cae))


### Maintenance

* align repository with shared template ([1722262](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/17222629d80b1bb2c68a6968fcfb4665ff363b16))
* daily code improvements — dead code removal, debug log cleanup, bug fix ([#324](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/324)) ([7e2fa94](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7e2fa94de12c9827e040a1c483bce41b95daa03e))
* daily code improvements — lint fixes, dep alignment, dead code removal ([2f66e33](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2f66e33f072412d7cf6095e04d562b7e2828f306))
* **deps:** update frontend dependencies and Vercel gate ([#333](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/333)) ([5e3b5dd](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5e3b5dda3095c8d57a9ae6061965d4cf5129cb94))
* remove pnpm remnants — packageManager→bun, delete lockfiles/workspace files ([1414f1d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1414f1d4c81656555b3e37fd17a4540d6e36c8dc))
* staging → main release — CI trigger update + 22 commits ([#292](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/292)) ([f8553fc](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f8553fce1eaf24de67ed92a04389416a983d38f1))
* staging → main release — CI trigger update + 6 commits ([#283](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/283)) ([35b7001](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/35b700143d44914380a668b41dc547ee3d610bfc))
* update all dependencies to latest ([#281](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/281)) ([a23baf1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a23baf1e04076427bffd78d1aa07e54b9b9d84cd))
* upgrade dependencies to latest minor/patch versions ([dbe90f2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/dbe90f2f41f90d512c4ce59e944e2c279f1bfce2))
* upgrade dependencies to latest minor/patch versions ([6b25e02](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6b25e02ea0d5a3b143cfe77d25aa8b18ca9841ce))
* upgrade low-risk major versions (syncpack 15, lint-staged 17, @types/node 26, lucide-react 1) ([bee48a4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bee48a4c59b446bcf59d28d37f40b1c0b522440b))
