# M1 — State and Data Layer

Status: implemented contract

This record closes M1.1 through M1.5. It assigns one owner to each state class, records the deliberately limited migrations, and defines rollback boundaries. It does not authorize framework, bundler, visual, or asset changes.

## Ownership decision table

| State class                                                                               | Owner                                                               | Lifecycle and hydration                                                                                                              | Persistence                           | Errors, loading, and invalidation                                                                                                                                              |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Component-local interaction (dialog open state, input drafts, carousel position)          | React component state                                               | Created and destroyed with the component; identical server/client default                                                            | None                                  | Render local pending/error UI; no global invalidation                                                                                                                          |
| Cross-tree ephemeral UI (app navigation drawer and notifications)                         | Provider-scoped `solid-js/store` createStore                        | One store per provider tree; deterministic initial state and reset seam; never shared across SSR requests                            | None                                  | `createMemo` selector accessors prevent unrelated subscribers from rerendering                                                                                                 |
| Wallet providers, signers, contracts, and chain state                                     | wagmi/ethers and existing provider boundaries                       | Hydrated from the wagmi cookie where supported; reset by wallet lifecycle                                                            | Existing wallet provider only         | Never copied into Zustand or a serializable query cache                                                                                                                        |
| Auth credentials, nonce, UUID, and agreement state                                        | Per-key local-storage vanilla stores read through selector hooks    | Client-only guarded hydration; legacy auth-status read remains bounded                                                               | Existing named local-storage keys     | Raw credentials never enter query keys; query keys use a non-reversible per-session scope                                                                                      |
| Favorites                                                                                 | TanStack Query profile-favorites cache                              | Derives the card-facing list through the query's select; no local-storage mirror                                                     | Memory cache only                     | Optimistic cache write, rollback to the previous cached value on failure, exact cached value pinned on success                                                                 |
| Remote API, profile, account, catalogue, rental, and product state                        | TanStack Query                                                      | Public DEGEN page is prefetched in its Server Component and dehydrated; authenticated queries begin only after client auth hydration | Memory cache only                     | Semantic keys, abort signals, one retry for non-4xx failures, 30 s authenticated stale time, 5 min public stale time, reconnect refresh, explicit mutation invalidation/update |
| On-chain reads                                                                            | wagmi query owner                                                   | Existing wallet hydration and address/chain keys                                                                                     | wagmi query cache                     | Existing refetch seams and 10 s on-chain stale policy remain intact                                                                                                            |
| Shareable filters, pagination, sorting, leaderboard selection, and rental search/category | Typed URL parsers (`src/url/parsers.ts` + `useQueryStates` adapter) | Typed parsers supply SSR/client defaults; invalid values normalize safely; router search updates                                     | Browser URL/history                   | Push history for discrete choices and pagination; replace history for text search; no parallel store or component copy                                                         |
| Smashers PlayFab user/session state                                                       | Existing SWR owner in `@nl/playfab`                                 | NextAuth/PlayFab boundary remains unchanged                                                                                          | SWR memory cache and existing session | Retained because there is no duplicate owner or measured benefit from a library-only rewrite                                                                                   |

## Per-app decision and migration order

| App        | Decision                                                                                                                                                                                              | Migration order                                                                                                                                | Rollback boundary                                                                                                                 |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `app`      | `createStore` for navigation/notifications, TanStack Query for every client-owned remote read and favorite mutation, and local typed parsers for the DEGEN, leaderboard, rental, and mint URL domains | Query client and parsers; remote reads; optimistic favorite mutation; URL consumers; remove legacy loader/bridges; scoped UI stores            | Revert each owner independently. Query and URL changes retain the same HTTP endpoints, response shapes, routes, and storage keys. |
| `smashers` | Retain React local state and PlayFab SWR                                                                                                                                                              | No migration; the one-shot login query token is an auth command, and the launcher-version read has one consumer with no duplicate cache owner  | Existing NextAuth/PlayFab boundary                                                                                                |
| `web`      | Retain server/static route state, component-local interaction, and the isolated claimable-NFTL on-chain read (now rendered through Astro shells; see m0 note)                                         | No migration; the NFTL read has one token-route consumer, aborts on disposal, and `web` has no wallet/query runtime whose cache it could reuse | Existing route modules                                                                                                            |
| `docs`     | Retain Docusaurus static/build state                                                                                                                                                                  | No client state domain to migrate                                                                                                              | Existing static build                                                                                                             |
| `api`      | Out of scope for client state libraries                                                                                                                                                               | Preserve HTTP cache headers and server ownership                                                                                               | Existing Express handlers                                                                                                         |

The order is intentionally additive until each replacement is covered. No route changes URL, response media type, auth header, wallet initialization order, keyboard interaction, responsive breakpoint, theme class, loading state, or empty/error surface.

## Query policy

- Query keys are semantic and centralized in `apps/app/src/query/app-query.ts`. Authenticated keys contain only a non-reversible session scope, never a token or authorization header.
- One `QueryClient` owner per request: TanStack Start's SSR query integration (`setupRouterSsrQueryIntegration`) wraps the router with the provider, so loaders and components share the same request-local client and the public cache survives client-side navigation. Route layouts must not mount a second `QueryClientProvider`; a nested provider shadows the integration, drops the loader prefetch onto the floor, and resets the 5-minute public cache whenever the layout unmounts.
- Query functions consume TanStack's `AbortSignal`. Four-hundred responses do not retry; other failures receive at most one retry. Mutations do not retry automatically.
- Public catalogue data is fresh for 5 minutes, matching its HTTP cache contract. Authenticated API data is fresh for 30 seconds. Existing on-chain wagmi reads keep their own 10-second policy.
- Favorite updates cancel the matching read, write the profile-favorites cache optimistically, roll back to the previous cached value on failure, and pin the exact cached value on success. Favorites are not mirrored into local storage.
- Logout/login cannot reuse another session's authenticated cache because the scope changes with the credential. Wallet/provider objects and credentials are never serialized or dehydrated.

## URL policy

- The DEGEN parser owns page, sort, layout, text search, price, tribe, background, cosmetic, token, and wallet filters. Empty/default values are removed from the URL.
- Leaderboard pagination and rental pagination, page size, and sorting use the same typed URL owner as their existing selections and filters. The mint artist override is a typed boolean, so only an explicit `true` enables it.
- Pagination and discrete selections push a history entry so Back/Forward restores prior state. Text search replaces the current entry to avoid a history entry per keystroke.
- Unsupported sort/game/time/category values and non-positive pages fall back to safe defaults. Filter arrays remove empty and repeated entries before use.
- The public DEGEN Server Component parses the same contract used by the client, prefetches the exact default 12-card query, and hydrates it under the request-local query client.
- Verification and login tokens remain direct read-only route inputs because they are commands/credentials, not reusable UI state.

## Removed duplicate paths

- Removed the custom `useFetch` reducer, per-hook cache, shared TTL map, and in-flight request map. All former production consumers now use TanStack Query.
- Removed the public DEGEN `DegenSearchParamsBoundary` synchronization component and manual `next/navigation` URL mutation in the migrated DEGEN and leaderboard paths.
- Consolidated the repeated favorite-DEGEN POST/effect logic from dashboard overview and dashboard DEGENs into one optimistic mutation hook, and removed its `FAV_DEGENS` local-storage mirror together with the auth local-storage mega-context. Auth and identity fields live in per-key local-storage vanilla stores consumed through selector hooks, and the favorites list derives from the profile-favorites query cache.
- Removed the module-level `QueryClient`; public DEGEN and authenticated route trees now use provider-scoped clients without adding the query runtime to unrelated public routes.
- Removed leaderboard row/count effects, the rental-pass effect, the launcher-version effect/state mirror, and the Merkle module/component caches. Their remaining client reads now use semantic TanStack Query keys, shared retry/cancellation policy, and explicit error surfaces.
- Removed dashboard DEGEN filter/default/result mirrors. Filtered results are derived once from the URL state and current catalogue data.
- Removed the unused `usePagination` hook. DEGEN, leaderboard, and rental pages read their route-specific URL contracts directly while the shared pagination-window helper remains pure.
- Retained `GamerProfileContext` only as a presentation aggregation boundary for loading flags used by its nested profile UI. It does not own or cache remote data.
- Mint-o-Matic no longer mounts wallet or ownership providers, so it can render without an account or wallet provider. The underlying remote/on-chain owner remains wagmi/TanStack Query where ownership-aware flows still use it.

## Evidence and acceptance

At the M0 commit `907444bd085e0b012702fdc918cbc3f961093c7b`, authenticated `useFetch` instances owned isolated caches, so two mounted consumers issued two requests. The M1 query contract test mounts equivalent concurrent reads against one semantic key and observes one query function call. The old production surface contained nine `useFetch` call sites plus its custom cache implementation; M1 contains zero.

Bundle and request-count acceptance uses the M0 profile and budgets without reinterpretation. The M1 evidence files record the exact baseline/candidate commits, individual samples, variance, and build output:

- `benchmarks/results/m1-app-before-2026-09-07.json` measures M0 commit `907444bd085e0b012702fdc918cbc3f961093c7b`.
- `benchmarks/results/m1-app-after-2026-09-07.json` measures M1 commit `395f27224c3289913b5f695b3cd7e7a958027a74`.
- `benchmarks/results/m1-app-build-after-2026-09-07.json` records three successful clean/incremental build pairs at the M1 commit.
- `benchmarks/results/m1-app-full-state-2026-09-08.json` measures the completed state migration at commit `8778cd4feb076bb2da5f91019f9762166958a8c6`, including five route samples and three successful clean/incremental build pairs.

| Same-host `/degens` median |          M0 | M1 complete |   Change | Gate                                                            |
| -------------------------- | ----------: | ----------: | -------: | --------------------------------------------------------------- |
| LCP                        |      480 ms |      440 ms |    -8.3% | pass                                                            |
| Synthetic INP              |       16 ms |       16 ms |       0% | pass                                                            |
| CLS                        |      0.0037 |      0.0037 |       0% | pass                                                            |
| TTFB                       |      3.9 ms |     13.9 ms | +10.0 ms | pass; absolute increase is below the 250 ms rejection threshold |
| Total transfer             |   545,237 B |   581,425 B |    +6.6% | pass                                                            |
| JavaScript                 |   388,039 B |   423,581 B |    +9.2% | pass                                                            |
| Requests                   |          55 |          60 |    +9.1% | pass                                                            |
| Memory                     | 8,530,199 B | 8,858,373 B |    +3.8% | pass                                                            |

Compared with the M0 three-run build record, clean build median changed from 33,277.8 ms to 32,217.0 ms (-3.2%) and incremental build median changed from 20,060.2 ms to 17,109.2 ms (-14.7%). All six completed-migration build samples exited zero. Run route evidence with `bun scripts/m0-benchmark.mjs --config benchmarks/m1-app-routes.json --include-local`; add `--build --build-app app` for build timing. A route, build, bundle, or request-count regression beyond the M0 budget rejects the migration and rolls back the relevant owner without changing public contracts.

## Rollback and residual constraints

- Rolling back the Solid stores restores the two context reducers without touching consumers outside navigation/notification providers.
- Local-storage store rollback restores the auth local-storage mega-context and the `FAV_DEGENS` favorites mirror without changing any storage key, value format, or the favorites POST contract.
- Query rollback restores an individual specialized hook at its prior endpoint. Do not restore the deleted global custom cache as a second owner.
- URL-parser rollback restores one route domain at a time; keep its current query-string spelling so deep links remain compatible.
- Authentication verification/signing, rent/terminate/profile-update/purchase/download actions, transaction gas estimation, and on-chain writes remain commands rather than cached server state. Their local pending/error state is scoped to the initiating interaction.
- Smashers PlayFab SWR, its single-consumer launcher version read, Web's single-consumer abortable claimable-NFTL read, wagmi query ownership, wallet providers, and component-local dialog state are explicit non-migrations, not unfinished M1 work. Adding a second state library or provider to those routes would add runtime and hydration cost without eliminating a duplicate owner.
- Production field INP/RUM is still unmeasured as recorded by M0. M1 claims request/cache ownership and regression coverage, not field-performance improvement.

## Terms acceptance migration (2026-12-13)

The legal-policy implementation replaces the unversioned agreement flag with `nl-terms-acceptance`, a browser-local receipt containing the legal version, SHA-256 of the accepted terms, and acceptance timestamp. Old acceptance is not migrated to new terms. The receipt is not an account signature, consent to optional analytics, or an NFT/code license. Auth token, nonce, UUID, and user ID storage are unchanged.
