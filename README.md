# Lx Search v4.5 · Spring

Sandbox snapshot from https://github.com/datakid/lx-search at `2266beb`, not deployed. Open `index.html`. Transparent tab icons (`favicon.svg`, `favicon-dark.svg`) and browser theme color follow Light, Dark or System. `tests/favicon.html` displays both at multiple sizes. Shell cache r4 includes both SVGs. Responsive refinements cover compact input text, touch targets, landscape insets and footer contrast. Verified light home and dark card results at 1280×800 and 390×844 and checked theme link switching. Still check native browser tabs and offline upgrades on target devices. No storage changes.

Sandbox import from https://github.com/datakid/lx-search at 39a21e4. No deployment. `css/results.css` adapts the table to two-line rows at container widths up to 665px. Cards start with secondary details collapsed on mobile and expanded on desktop. Check `index.html?avail=paid&sort=name-asc&density=table` and change `density` to `cards` to compare. Storage keys and data are unchanged. Before release check expanded rows, long entries, screen readers and offline updates on target devices.

`js/stream.js` and `css/stream.css` add native window scrolling with virtual pages, measured spacers and forward/backward buffering. The desktop rail supports pointer scrubbing and keyboard jumps. At narrow widths or low heights, a sticky letter picker opens a counted grid. For verification open `index.html?avail=free&sort=name-asc` and try a middle letter, scroll back, then switch to table. Browser find and print only see mounted results; use the formulary search for all records.

Sandbox copy of https://github.com/nickburser122/lx-search-svg at c622e205, with local changes.

Sandbox adaptation of https://github.com/datakid/lx-search (329eb74). No new deployment. Static app, no backend. Serve over HTTP(S) and open `index.html`. Built-in formulary: 1,261 rows before normalization. Experimental reference data, not a complete or current prescribing source.

## Interface

The activity drawer, keyboard shortcuts, engine picker, filters, cards, table, pinning, comparison, data tools and light/dark/system themes remain. `css/studio.css` and `js/studio.js` add local Inter typography, responsive controls, clickable query examples. `css/dawn.css` styles the spring wordmark, search bar, controls, results and `images/flow.jpg` landscape. The page logo uses `images/icon-spring.jpg`. Studio removes the black matte on canvas. Filter and engine controls retain fixed hit areas through hover and press. Motion respects reduced-motion preferences. No subtitle. The landscape is hidden while browsing results.

The landscape combines the supplied flow image with `images/filaments.jpg` as a luminance mask. The supplied engine JPGs are cached with the shell. DuckDuckGo is the default web search engine until a visitor picks another; the stored choice wins. A grain wash over the landscape hides gradient banding. While browsing, the results toolbar sticks and gains a translucent backdrop only once pinned, so it stays quiet at rest. The Activity toggle and theme switcher scroll away on narrower result pages to leave the sticky toolbar clear, and the Activity button follows the panel side, seated under the theme switcher when both are docked right. Swapping panel sides glides the open panel (Activity or Filters) and the toggle across instead of teleporting, and the swap is skipped under reduced motion. Inter Latin variable is sourced from Fontsource. Check the engine menu in both themes after the service worker updates.

## Startup and search

The entry point contains the data and app directly. No second HTML fetch, runtime patching or document rewrite. `src/original.html` remains the upstream data source for export tools with local font references. The entry CSP restricts resource loads and requests to the same origin (plus inline code and local image data/blob URLs). External web/image search is user-initiated. No CDN runtime dependencies. The legacy inline library in the copied document is inert. Historical bootstrap, runtime patches and modularizer are not required or bundled.

`js/search-engine.js` ranks indexed matches, warming datasets in short resumable idle slices and caching small result sets. `vendor/fuse.min.mjs` is Fuse.js 7.5.0 from jsDelivr, used for fuzzy fallback, suggestions and filter lookup. Strict and lenient searches share one lazily created index per dataset. Input coalesces until after the next animation frame, skipping intermediate IME input and superseded work. The stream mounts groups of seven cards or sixteen table rows. The legacy manual pagination path remains as a script-load fallback. Shared tokenization normalizes decimals, Arabic/Persian digits, percentages and unit aliases. Explicit numeric-unit pairs require exact indexed pairs; numeric queries skip generic Fuse fallback. Explicit ratios are matched in order within one field, including slash, per and لكل forms. Indexed aliases support reverse lookups. No dose conversions or clinical equivalence implied. Token lookup is limited to 32 distinct terms. `sw.js` caches only the listed app shell. Increment CACHE for every release.

## Routes

- `index.html?q=celebrex` supports `avail=paid|free`, `sort=relevance|name-asc|name-desc|price-asc|price-desc`, `density=cards|table`, `f_class`, `f_form`, `f_authority`, `f_company`, `item=<id>`, `debug=data`.
- Operators include `under 50`, `over 20`, `class:cardio`, `auth:gp`, `form:tab`.
- `tests/search.html` runs 26 tokenizer checks and benchmarks token lookup against the source dataset; `tests/favicon.html` previews the icon.

## Data and storage

`localStorage`: `lxDataV3`, `pinnedItems`, `searchHistory`, `theme`, `lxSortMode`, `lxDensityMode`, `panelDockSides`, `preferredSearchEngine`. Storage is origin-specific.

The optional `data/formulary.json` is not included upstream. Generate it with `tools/export-json.html` or `node tools/export-json.mjs v3.0`. Supply `version`, `updated`, `paid` and `free` arrays in the exported format. Rows require `name`; preserve IDs to maintain pins. Refresh validates and saves the published file locally; right-click Refresh to revert to built-in data.

## Remaining work

Desktop and mobile preview checks covered home and M jumps; desktop simulated bidirectional scroll and table T jump, and mobile picker layout were also checked. The v4.5 polish adjusts theme-aware icon fills, engine mattes and right-docked Activity spacing. Index construction reuses repeated field tokens. All 26 tokenizer checks passed; desktop light home was checked. Verify dark mode and right docking at compact widths before release. Manually test pointer edges and keyboard navigation on target browsers, confirm offline installation and review browser network traffic. Check LCP, INP and CLS on representative devices and hosting before release. Publish a reviewed formulary JSON if remote refresh is needed. A future build step can strip the unused original library bytes and separate the dataset from the entry point.

Inter: inter-license.txt. Fuse.js: Apache-2.0.
