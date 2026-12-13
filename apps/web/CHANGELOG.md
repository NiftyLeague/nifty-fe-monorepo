# Changelog

## [2.4.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v2.3.0...web-v2.4.0) (2026-12-13)


### Features

* unify licensing, legal terms, and creator rights ([#2050](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2050)) ([4a1f7cd](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4a1f7cda6249954511fbbe6152dd8a7c49e0dc8b)), closes [#2049](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2049)

## [2.3.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v2.2.0...web-v2.3.0) (2026-09-30)


### Features

* **ci:** deploy through the cf CLI; drop the deploy-only wrangler.jsonc files ([#2032](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2032)) ([5338860](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5338860067b28debaaf26f37390f464b79546786))
* **deploy:** deploy all workers via the cf CLI ([#2031](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2031)) ([e33b2aa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e33b2aa3477157f77fe83d5825f1424f1cd0a784))


### Bug Fixes

* **ci:** pick up the cf production-build and diagnostics fixes (code-foundry v1.37.2) ([#2036](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2036)) ([3647297](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3647297acd8171ec8f361e151823a2dae5105d82))

## [2.2.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v2.1.0...web-v2.2.0) (2026-09-22)


### Features

* **assets:** serve website media from the CDN ([#2011](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2011)) ([3f0e354](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3f0e3548739f00f14a311599f8b537f65de1b218))

## [2.1.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v2.0.0...web-v2.1.0) (2026-09-22)


### Features

* **build:** self-hosted turbo remote cache on Cloudflare + cached deploy builds ([#2007](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/2007)) ([6bd036b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6bd036bd5112d45ee851019ded39cf9d4ab3b3d3))

## [2.0.0](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.32...web-v2.0.0) (2026-09-21)


### ⚠ BREAKING CHANGES

* migrate all apps from Vercel to Cloudflare Workers ([#1996](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1996))
* **lint:** adopt strict @shadcn/lint, Kobalte primitives, and React-era cleanup ([#1961](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1961))
* migrate monorepo from React to SolidJS ([#1955](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1955))

### Features

* **a11y,e2e:** axe sweep, app browser E2E, visual baselines, and the M5.5–M5.8 audits ([#1923](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1923)) ([4dc7c1d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4dc7c1d44991e8d5d0e0669f9b2def10c63fb8c6))
* **analytics:** unify the web-vitals payload and gate telemetry to production ([#1919](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1919)) ([ec77480](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ec77480181f9e90bbbb2f2eeb19a42e881297763))
* migrate all apps from Vercel to Cloudflare Workers ([#1996](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1996)) ([2f7fa04](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2f7fa0485e91a371d4d26dc93ad5e1a7bc1732f5))
* migrate monorepo from React to SolidJS ([#1955](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1955)) ([1e54f2c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1e54f2c1c1b4460f9711fa09b485dbebac29afa1))
* migrate public degen assets from AWS S3 to Cloudflare R2 ([#1953](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1953)) ([2d23882](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2d2388286e5edda283df8f031424c679eecaa43c))
* **ui:** make the shared primitives accessible and pin the contracts ([#1900](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1900)) ([1c382c6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1c382c684aa9ad06536eb081a913d696f15c9638))
* **web:** M5.5 complete audit — measured LCP fixes, keyboard-only pass, SEO and cache verification ([#1939](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1939)) ([d869b04](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d869b047237328335079cdc82acc94ef6c375d6c))
* **web:** migrate marketing site from Next.js to Astro static + Cloudflare Worker variant ([#1866](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1866)) ([eedea02](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/eedea02e0e49138988ff148f805546751805bd12))
* **web:** refresh marketing surfaces and navigation ([#1927](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1927)) ([1ed147f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1ed147f8bdd7d42c98d7bb110499cbf6e4690c62))
* **web:** regression matrix for M5.1 plus interaction E2E coverage ([#1916](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1916)) ([cddb6cb](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cddb6cbf72f15404dbfbcbb3eb7c87c4a3d41850))
* **web:** serve degen 3D models as R2-hosted GLBs ([#1972](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1972)) ([f20b6f7](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f20b6f73cb52e828b16e0fa71f7550108d288791))


### Bug Fixes

* app-route-cleanup-audit-comments ([#1940](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1940)) ([6cf99ad](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6cf99ada8d2b413f525b0a8ffc62ef2ac8a16b7a))
* **ci:** replace bunx-chained install command for Vercel builds ([#1995](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1995)) ([aa54a01](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/aa54a01d0a1616a551ef011aea5e5394ed975934))
* **fonts:** declare the shared faces once and repair web's special-face drift ([#1893](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1893)) ([3eda7c5](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3eda7c5d2ac90b153236ed315cc737a8ef45f0fc)), refs [#1887](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1887)
* **global:** clean Nifty World routes and audit comments ([#1938](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1938)) ([0739b8e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0739b8e5ea8813681aecb08df1898335af6c6a44))
* **seo:** consolidate docs on the apex /docs surface and clean sitemaps ([#1976](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1976)) ([cbbc094](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cbbc094c1fc46f9056d95a212c7ef60e6429298a))
* **web:** address marketing page layout and styling feedback ([#1936](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1936)) ([a70d2d2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a70d2d24aaa7cb5b5813e0418df84b380aa6010e))
* **web:** console-game load timing, seamless avatar marquee, roadmap cropping ([#1868](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1868)) ([2202aa4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2202aa4cd4e4f998c02d8533739e6b71a17596cd))
* **web:** hide the game-card tag when the headline row cannot fit it ([#1964](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1964)) ([c148fd4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c148fd4ba58eeb9722c6fff66bd71741daf31520))
* **web:** scope responsive hero preload ([#1941](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1941)) ([1a57c6d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1a57c6db08c9ac31ecb5f9fd30d9c6034199a3cf))
* **web:** serve degen run-cycle sprites as animated WebP ([#1978](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1978)) ([1b7a298](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/1b7a29870cda4bef4062890fdf718998094181ed))
* **web:** shell rewrite destinations must use clean urls ([#1867](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1867)) ([a7426ab](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a7426ab5626d5e8371a0bb45d984816d9869e3b8))


### Performance

* complete M5 follow-up audit ([#1943](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1943)) ([7a79f14](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7a79f14bb2e27701317fc97c59da1caeddb31bc2))
* post-migration modernization pass across web, smashers, and app ([#1946](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1946)) ([d462b8b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d462b8b2a0d09ab21b69edba1e8e8714f0387b3a))


### Maintenance

* **astro:** adopt the shared app config and Astro tsconfig base ([#1896](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1896)) ([dd2d546](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/dd2d546183e2dcc8d668ac4f61c11c04a5098716)), refs [#1888](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1888)
* **images:** share the image attribute contract across surfaces ([#1905](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1905)) ([0ca7745](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0ca7745350736df945cd39f77cf8acfbc79da08f)), refs [#1836](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1836)
* **lint:** adopt strict @shadcn/lint, Kobalte primitives, and React-era cleanup ([#1961](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1961)) ([d08c29f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d08c29f96cce9fa51f30ab082c68d3415a0d7500))
* **telemetry:** share the activation primitive and container loader ([#1897](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1897)) ([66f28cf](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/66f28cf8239433c91e81819843b0acbb7edbd52e)), refs [#1889](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1889)
* web-astro-shell-native ([#1951](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1951)) ([ff6f07b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ff6f07b98ad88fa12e9977d97a19ae116e9a4106))
* **web:** remove dead imports and preserve deferred chunks ([#1873](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1873)) ([6aa61ad](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6aa61ad6292c919acb46ac2b02f4423bdd1dfd5f))
* **web:** remove the dead Next-compat Link shim ([#1894](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1894)) ([64bb6d8](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/64bb6d8ca3049eae9b61e331b03d8f24a31c8d05)), refs [#1891](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1891)

## [1.0.32](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.31...web-v1.0.32) (2026-09-09)


### Bug Fixes

* **docs:** restore dual-host routing ([#1860](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1860)) ([4abb0cf](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4abb0cfdb6e044da3aa1578a4cce390e8f46cbd5))

## [1.0.31](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.30...web-v1.0.31) (2026-08-30)


### Performance

* **ui:** defer console interaction bundle ([768e99f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/768e99fe93e4006727b314cea34b6e53daa141ae))

## [1.0.30](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.29...web-v1.0.30) (2026-08-30)


### Performance

* **web:** defer below-fold home loader ([#1416](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1416)) ([9ea3221](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9ea3221ac8d75818a3b6628c99a7517016a22d76))

## [1.0.29](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.28...web-v1.0.29) (2026-08-28)


### Bug Fixes

* **build:** stabilize app bundler paths ([31f0082](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/31f0082d2e0f0601f8fb6da675c37ba0517471c6))
* restore grouped web and app visuals ([a744026](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a74402659fcb9f9e8f5fe1ee6c36cd9b6a2cee3b))


### Performance

* **css:** exclude test sources from app scans ([0c8ef0f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0c8ef0f2ec7503ad4dc1d808c77e3b508a02bcec))
* **navigation:** avoid background route prefetch ([4d2f627](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4d2f6276e11c813343ac857b8219a4ed5b146df6))
* **ui:** slim global error fallback ([f66f7f0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f66f7f0844a8c14e6dd689a67d0a111b2f663fa2))
* **web:** defer below-hero console video activation ([e2cd14c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e2cd14c4745b004b04c28a05459286cffe488974))
* **web:** defer homepage console backdrop ([bcdd8d1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bcdd8d1b4860bc31aeda6b213f969c4c769eebc2))
* **web:** eager-load console backdrop without video ([d7e0873](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d7e087311149188fd37cf52bda00128d8651e044))
* **web:** optimize deferred roadmap media ([aec33d7](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/aec33d768931f8bee3653613b8a830ab6694aced))
* **web:** use native external footer links ([e9b31d6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e9b31d6d2c324148f331eb49819d8cbadf9623e2))

## [1.0.28](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.27...web-v1.0.28) (2026-08-25)


### Maintenance

* promote validated staging tree ([885b942](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/885b94251926e7137318f5418e00623ffed64a87))
* promote validated staging tree ([901173b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/901173bfa84c388162a0e6cc06a46c8635b15a10))
* release main ([27554a3](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/27554a362cbd9fa8cb191976851b56b9ee1a5228))

## [1.0.27](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.26...web-v1.0.27) (2026-08-25)


### Maintenance

* promote validated staging tree ([0404ede](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0404ede7a3346822f3de35be644e43cb59513f17))

## [1.0.26](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.25...web-v1.0.26) (2026-08-25)


### Maintenance

* promote validated staging tree ([db5fb09](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/db5fb09f1466a8a49a065397fb12d23299e11885))

## [1.0.25](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.24...web-v1.0.25) (2026-08-25)


### Performance

* **config:** promote shared Sentry build options ([7160070](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/71600705ef52ff9bae5cc9b6dd65f3ba15b84cb1))

## [1.0.24](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.23...web-v1.0.24) (2026-08-24)


### Performance

* **images:** deduplicate responsive candidates ([2c21643](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2c2164363f040817b4219608f52084a43b1a6380))

## [1.0.23](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.22...web-v1.0.23) (2026-08-24)


### Performance

* **ui:** reduce scroll and motion work ([#1134](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1134)) ([2f1544f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2f1544f5d9afbd71702051f51657d6d805e189a1))

## [1.0.22](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.21...web-v1.0.22) (2026-08-24)


### Performance

* streamline canvas interaction and navbar scroll state ([3d60607](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3d60607967726ed5b699bdf6d605d278b1fa5de7))

## [1.0.21](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.20...web-v1.0.21) (2026-08-24)


### Performance

* **web:** defer below-fold game-card videos ([b812388](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b81238804c3a219451fc24bf3a60dbb1af517913))


### Maintenance

* **deps:** bump the npm-dependencies group across 1 directory with 2 updates ([#1104](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1104)) ([f611091](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f611091b45e1302ff7fa07a915a5e12fc2da2db2))

## [1.0.20](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.19...web-v1.0.20) (2026-08-23)


### Performance

* **build:** reuse Turbopack cache across worktrees ([77c491f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/77c491f8a860397b341e6eaad85fd6951ca88450))

## [1.0.19](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.18...web-v1.0.19) (2026-08-23)


### Performance

* **web:** defer decorative hero artwork ([#1090](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1090)) ([9a61531](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9a61531c324bf9f3b3c1cb1264e5c304b19d1e09))

## [1.0.18](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.17...web-v1.0.18) (2026-08-23)


### Performance

* **web:** defer GLTF viewer controls ([8c5c112](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/8c5c1125aa78e9a9e68f763cee8c0fbce5762561))

## [1.0.17](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.16...web-v1.0.17) (2026-08-23)


### Performance

* **web:** server-render home section shells ([e890640](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e890640bce24f1629b9819c694fec6b93ae7452d))

## [1.0.16](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.15...web-v1.0.16) (2026-08-23)


### Performance

* **web:** keep static home sections on server ([#1065](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1065)) ([c792d10](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c792d10bec5ab2d717532b2333bf55e4b41e8c61))

## [1.0.15](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.14...web-v1.0.15) (2026-08-23)


### Performance

* **web:** restore deferred below-fold containment ([79138b0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/79138b04ac2d0f54d22bbda93a47ccc70e5d8d47))

## [1.0.14](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.13...web-v1.0.14) (2026-08-23)


### Performance

* **web:** defer roadmap catalog ([5f75c2b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5f75c2bd47ca5b9ca5a5fedf60bf6f3d8c47e19b))

## [1.0.13](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.12...web-v1.0.13) (2026-08-23)


### Performance

* **web:** deprioritize deferred artwork ([#1032](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1032)) ([ada630a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ada630aae18e9e9650956e92f9403eeccb63f2ce))

## [1.0.12](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.11...web-v1.0.12) (2026-08-23)


### Performance

* **web:** split deferred home section bundles ([#1020](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/1020)) ([fbf1089](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/fbf10896113d14af81467101a7a4508cd35f7e80))

## [1.0.11](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.10...web-v1.0.11) (2026-08-22)


### Maintenance

* fix typo and remove dead code ([#990](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/990)) ([9871756](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9871756e6d5fcacff05834da47072329e319cb04))

## [1.0.10](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.9...web-v1.0.10) (2026-08-22)


### Performance

* **images:** add small responsive candidates ([#977](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/977)) ([41f98d4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/41f98d47d5f164dd0554b99c2d708e5167993d3f))

## [1.0.9](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.8...web-v1.0.9) (2026-08-22)


### Performance

* **web:** defer Games lobby video loading ([6f49997](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6f4999718c3b001e6f0f27a57114b60325ce4780))

## [1.0.8](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.7...web-v1.0.8) (2026-08-22)


### Performance

* **web:** optimize lore background loading ([#965](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/965)) ([4ad35de](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4ad35de8130e60d3efddad05e4fd6b2331cdfd96))

## [1.0.7](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.6...web-v1.0.7) (2026-08-22)


### Performance

* **smashers:** optimize party modes poster delivery ([#958](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/958)) ([ee4261a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ee4261aa4b257b4d5bbf7acc2bbeb8233846ffc5))

## [1.0.6](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.5...web-v1.0.6) (2026-08-22)


### Performance

* **build:** remove stale Next TypeScript CLI toggle ([#954](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/954)) ([a6d134a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a6d134a5ca728fb7c1b4e1545557ec35a3587498))

## [1.0.5](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.4...web-v1.0.5) (2026-08-22)


### Bug Fixes

* **ci:** control hosted feature branch spend and staging realignment ([27de2c1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/27de2c1b035b68ce2e9767532f02c04452fbe1e5))


### Performance

* **app:** slim public route shell ([#513](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/513)) ([12eced5](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/12eced5750ac202ac0d080dd21f653c80b56539e))
* defer console game client boundary ([#485](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/485)) ([9754bba](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9754bba581b67a8398c9a3acb1af2b6ee5dd2fbc))
* defer marketing sections below the fold ([#491](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/491)) ([bcc90a8](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bcc90a87b0b41c3918423e7a0c43e2d7908b5bf9))
* defer shared analytics loading ([#484](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/484)) ([15f84af](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/15f84afa2aa243d243374887631e21f6f77044db))
* defer shared media and client boundaries ([#463](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/463)) ([89a5922](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/89a5922d80ef719f91dbaf851866581052e0c98f))
* defer shared Sentry client SDK ([#474](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/474)) ([974021c](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/974021cfe5ea63396ca24ac4a22b9bb32aa148c8))
* defer shared Sentry initialization and route loading ([21203df](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/21203dfdfc659868bd8355e0ac529b57171d41df))
* defer wallet network and public carousel code ([#477](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/477)) ([9373219](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/93732194ede6a6ed1200308df9fb5d93dd673693))
* enable incremental marketing app builds ([9eecdea](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9eecdeaad1aebc95516e368ee19e4d4970fa7996))
* keep marketing pages server-rendered ([#510](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/510)) ([49e1ae9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/49e1ae927afa67e333b3679069c1153d987c6564))
* keep web navbar config server-rendered ([#509](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/509)) ([2222ec0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2222ec00263a7a19f67584dd6f3537ec4ad0b7b7))
* narrow production sentry source maps ([14987a2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/14987a224703313685632eb71a4b45ac2d251a5e))
* reduce homepage hero preload contention ([#500](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/500)) ([70fda3f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/70fda3f5940b4934ee8a580a80cc9e402cdf36ee))
* reduce initial media and route payloads ([#911](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/911)) ([f74a41b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f74a41b419f797a5a8170fa78adeebfd8d9d6602))
* reduce shared app and website runtime cost ([#462](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/462)) ([f311471](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f311471139733ba4ca20b1e95aa6d999cd800884))
* **ui:** scope font preloads by app theme ([#533](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/533)) ([265b2b1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/265b2b123ae0eddeba7faae16b23ff8ad2cc3c33))
* **web:** defer careers job cards ([#565](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/565)) ([fdc0d39](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/fdc0d39ed60de36fdcc772a58dc8ac642b3ec7a1))
* **web:** defer decorative image preloads ([#563](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/563)) ([9800db3](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9800db37ea565239d6d340b32c2fd177ded1f46e))
* **web:** defer GLTF viewer client graph ([#587](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/587)) ([787f083](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/787f08351db001697881f877f16ce6efffc16f89))
* **web:** defer GLTF viewer until selected ([4bfa927](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4bfa9270f08ad10c345ff1a0d456d58626b5a93c))
* **web:** defer homepage degen carousel ([#590](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/590)) ([49433db](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/49433db05e931118df181f76d42b4b327942730b))
* **web:** defer overview FAQ interaction ([#564](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/564)) ([ea27f43](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ea27f43a5553bcf64c828e293fff6ee9ead58947))
* **web:** defer team mobile carousel ([#591](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/591)) ([7bf0bd9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7bf0bd9f356165565bea1baa032341a0e477a48f))
* **web:** keep legal pages server-rendered ([#522](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/522)) ([5e267de](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5e267de330ec8461340cf85cc3e1f5860a533427))
* **web:** lazy-load shared YouTube embeds ([#539](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/539)) ([c1a9814](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c1a9814fe999ba767be3aefd2ccc1e8471cece0c))
* **web:** limit overview image preloads ([#562](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/562)) ([78c11e9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/78c11e92f5e8c9c43c3b3857597301640c972b94))
* **web:** optimize roadmap animations ([#543](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/543)) ([da98ac0](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/da98ac0f85e7e5d0bec59f00d204c55631d9843f))
* **web:** remove decorative coin scroll runtime ([#593](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/593)) ([6108ec6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6108ec69dc84062a37f0bb92d344c093de142337))
* **web:** remove default marketing animation boundaries ([#523](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/523)) ([e827962](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e827962319e335f8192abe401ef4cc518804427e))
* **web:** right-size marketing images ([#560](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/560)) ([f0d94b5](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f0d94b54a73cc37c2ee0d5babc992041d981c6cc))
* **web:** right-size secondary marketing images ([#561](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/561)) ([ddfe4a9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ddfe4a98db0360e2d42bf00bb43c35070009ddfb))
* **web:** server-render GLTF viewer shell ([#527](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/527)) ([cd7a5b9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cd7a5b997e6fd00794298163b5565628fbc16d59))
* **web:** slim home page animation client graph ([#548](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/548)) ([b50c1e2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b50c1e2ac74f7979cf7d99e7cfd8f2050d217382))
* **web:** slim roadmap icon dependency ([#572](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/572)) ([ae1c94e](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ae1c94eb6b2ad60a9d19482f6c2297250c04c45b))


### Maintenance

* **ci:** defer hosted builds until ready ([#511](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/511)) ([c745938](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c745938146c7f7ca57d3df11da904e5d9cc81105))
* promote staging GLTF viewer hotfix to main ([8bb1a53](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/8bb1a53bd02e9c420ffd024a659e4652ae027c60))
* promote staging to main ([e0bbf03](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e0bbf03b70e80750b523a0da964b27d6a8ea6e8f))
* promote staging to main ([cc77798](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cc77798c50da9641287aae69f5c73564e0be07cd))
* promote staging to main ([b31b504](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b31b5047539c2dbc7563e87323b61bc1b60df019))
* promote staging to main ([c47739a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/c47739aba71233e04dfc48c42ff2acc27c86aca1))
* promote staging to main ([99c3dc1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/99c3dc1853c41ca147a1ba198e761172b5516260))
* promote staging to main ([3cca3a1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/3cca3a16ae87f74097c5c6be68115aec94737d55))
* promote staging to main ([39e5303](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/39e53032eb8ea831d67af545e8bc53ca8fe974c8))
* promote staging to main ([e950a71](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e950a71bb5cdfcbbd77bb23fca0edbb807dcd4ad))
* promote staging to main ([43f65db](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/43f65db4a4343f816a48540c694166151906658c))
* promote staging to main ([9e3cef2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/9e3cef2ca40bcb76fe54e9f24d582bd122ce5d4f))
* promote staging to main ([792b81f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/792b81fdf8c6322987d839cbc80a38f6d49abc8f))
* promote staging to main ([7fc3caa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/7fc3caae951ca17ed3b66a8eb1368c62f459f76f))
* promote staging to main ([17e1cb9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/17e1cb959d8a231859802fe92802c9ef6ec1af35))
* promote staging to main for GLTF NFTL hotfix ([b66c5f9](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/b66c5f9af80715e267f7925b3fd5793721bccbc1))
* promote staging to main for release ([887a71b](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/887a71b0383d763925a9065cf6af548bb7e11211))
* promote staging tree to main ([4860b22](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4860b2210eecc5af2b5c31fffc08546bcf0175c1))
* promote validated staging to main ([6aae680](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6aae6802d77e1ec91da746d2e63f9abba4482f4e))
* sync original staging content to main ([#901](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/901)) ([17415b6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/17415b6e4913a4c60c435b33cbfb69eb67d6fd20))
* **ui:** share accordion and icon button primitives ([#568](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/568)) ([0e545fa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0e545fab64a99ebfc745e951598f80454a14fbc0))

## [1.0.4](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.3...web-v1.0.4) (2026-08-10)


### Maintenance

* promote tested staging tree to main ([5b82877](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5b8287785a21b2892241a67420ab13ca283dfb87))

## [1.0.3](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.2...web-v1.0.3) (2026-08-09)


### Bug Fixes

* sync-local-commits-to-staging ([#371](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/371)) ([37d95fb](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/37d95fba2daf7c0972eec715fea7ee32e1ea0c0e))


### Maintenance

* extract shared degens page logic and remove dead console output ([#379](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/379)) ([92ec323](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/92ec323cef0b9054015f9e2214407beabb91ebb1))

## [1.0.2](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.1...web-v1.0.2) (2026-08-07)


### Maintenance

* drop-mui-support ([#360](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/360)) ([cf09198](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/cf0919857ea50424d4dc70f721238aa209abd46b))

## [1.0.1](https://github.com/NiftyLeague/nifty-fe-monorepo/compare/web-v1.0.0...web-v1.0.1) (2026-08-02)


### Bug Fixes

* bump all react/playfab/theme/ui react-dom to 19.2.8 (resolve docs test version mismatch) ([45e37a2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/45e37a206771e0a32ea180dddec51a7a85576f06))
* exclude test files from type-check (bun:test not tsc-resolvable) ([05acfaa](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/05acfaa55cd7ed357c9e4f6927a4d0588d74f17d))
* restore workspace:* protocol and pin react-unity-webgl to v8.8.0 in apps/app ([0b28131](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0b28131527d2284ea55a9b497f2786fed4984806))
* strip broken --project-placeholder filters from all test scripts; run bun test directly ([5de1d6f](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5de1d6fec320a361606630138106f0b82dff4023))
* **test:** import describe/expect/it in 000-setup-dom copies ([d77db3a](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/d77db3a1a653abcf13528c3db1154b5ce48c764c))


### Documentation

* add Vercel env connect/sync instructions to README ([4f34954](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/4f34954365497fed42f06e279f33a29fe3e75eba))


### Tests

* add coverage for preloader-base (+90%) and gas.ts (+25%) ([#282](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/282)) ([5fd7249](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5fd7249aaa9150c72e0b24a03f8fb61a18fa439f))
* bun 1.4.0 + happy-dom per-file registration infra ([72e2d33](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/72e2d33fb8ecca9c7955b1bf3e7608ada8cb31bd))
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
* **deps:** bump next from 16.2.10 to 16.2.11 ([#289](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/289)) ([e72b4a1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/e72b4a183fc4cb286f28234481e2e2aada8d0697))
* **deps:** bump react-dom from 19.2.7 to 19.2.8 ([#288](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/288)) ([ab97194](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/ab971942565d8e8835bd0b36372ea8bb83d16689))
* **deps:** update frontend dependencies and Vercel gate ([#333](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/333)) ([5e3b5dd](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/5e3b5dda3095c8d57a9ae6061965d4cf5129cb94))
* **deps:** weekly update ([0889db6](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/0889db6360837a66b3188677e93f762e5b5a9c2d))
* migrate to bun — CI, husky, turbo, symlinks fix, 7 verbs ([2b7fb74](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/2b7fb746afdd260648d844ca5b04bcf57c027b7c))
* staging → main release — CI trigger update + 22 commits ([#292](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/292)) ([f8553fc](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/f8553fce1eaf24de67ed92a04389416a983d38f1))
* update all dependencies to latest ([#281](https://github.com/NiftyLeague/nifty-fe-monorepo/issues/281)) ([a23baf1](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/a23baf1e04076427bffd78d1aa07e54b9b9d84cd))
* upgrade 5 medium-risk deps (three, uuid, axelar, cow-sdk, react-intl) ([bd6b90d](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bd6b90d9e2f908a62f921be9f0d138663c168112))
* upgrade dependencies to latest minor/patch versions ([dbe90f2](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/dbe90f2f41f90d512c4ce59e944e2c279f1bfce2))
* upgrade dependencies to latest minor/patch versions ([6b25e02](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/6b25e02ea0d5a3b143cfe77d25aa8b18ca9841ce))
* upgrade low-risk major versions (syncpack 15, lint-staged 17, @types/node 26, lucide-react 1) ([bee48a4](https://github.com/NiftyLeague/nifty-fe-monorepo/commit/bee48a4c59b446bcf59d28d37f40b1c0b522440b))
