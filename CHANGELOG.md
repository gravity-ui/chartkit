# Changelog

## [9.1.0](https://github.com/gravity-ui/chartkit/compare/v9.0.0...v9.1.0) (2026-12-24)


### Features

* **deps:** Update `@gravity-ui/charts` `2.0.0` -&gt; `2.2.0` ([#990](https://github.com/gravity-ui/chartkit/issues/990)) ([9999792](https://github.com/gravity-ui/chartkit/commit/9999792032ada966681a8907842f4061585faec3))
* **i18n:** take the chart texts from the uikit dictionaries ([#991](https://github.com/gravity-ui/chartkit/issues/991)) ([1058e93](https://github.com/gravity-ui/chartkit/commit/1058e93b0a4e7f9bdebf7bf6fd1057bcfb93cc0a))
* **indicator:** add secondary values and number formatting ([#969](https://github.com/gravity-ui/chartkit/issues/969)) ([860e627](https://github.com/gravity-ui/chartkit/commit/860e627c7c95fc581030b949332d76372dd5e9c4))
* **Yagr:** add prepared point labels ([#968](https://github.com/gravity-ui/chartkit/issues/968)) ([53fe854](https://github.com/gravity-ui/chartkit/commit/53fe8545cf087ce4af5754a83e1b4a9d0bee03bb))


### Bug Fixes

* configure trusted publishing ([#981](https://github.com/gravity-ui/chartkit/issues/981)) ([ed4314d](https://github.com/gravity-ui/chartkit/commit/ed4314d29bade7cae5655b74b3f3abbb445461ca))
* **indicator:** handle empty data before normalization ([c12c03a](https://github.com/gravity-ui/chartkit/commit/c12c03af0ddb2932d949e5a7a6a74f6467c7c303))
* **indicator:** reduce spacing below the primary value ([#983](https://github.com/gravity-ui/chartkit/issues/983)) ([b977d08](https://github.com/gravity-ui/chartkit/commit/b977d081457225bab17426be802e2970096f1bc4))
* **indicator:** restore the no-data state for empty objects ([#976](https://github.com/gravity-ui/chartkit/issues/976)) ([c12c03a](https://github.com/gravity-ui/chartkit/commit/c12c03af0ddb2932d949e5a7a6a74f6467c7c303))
* **SplitTooltip:** keep the main pane from collapsing on layout changes ([#963](https://github.com/gravity-ui/chartkit/issues/963)) ([58fdf7d](https://github.com/gravity-ui/chartkit/commit/58fdf7d124b9db5f2207245cd8b0b25fbd6a4cef))

## [9.0.0](https://github.com/gravity-ui/chartkit/compare/v8.12.0...v9.0.0) (2026-11-06)


### ⚠ BREAKING CHANGES

* `@gravity-ui/uikit` peer dependency is now `^8.0.0`; `ThemeProvider` becomes `Provider`. Follow the [uikit migration guide](https://github.com/gravity-ui/uikit/blob/main/docs/migration-to-v8.md) first.
* React 16 and 17 are no longer supported: the `react` peer dependency is `^18.0.0 || ^19.0.0`.
* The package ships real CommonJS in `build/cjs` and strict ESM in `build/esm`; `main`/`types` point to CommonJS, `module` to ESM, and every entry of `exports` has `import`/`require` conditions with types. Deep imports of `build/*` files must be updated to `@gravity-ui/chartkit` or a plugin subpath.
* Compiled to ES2022 instead of ES2017: the runtime or the build must support ES2022 syntax.
* `require` of the CommonJS build directly in Node needs Node 20.19 / 22.12 or later (`require(esm)` for ESM-only dependencies of uikit 8 and charts 2) and a loader that handles `.css`.
* `@gravity-ui/charts` is updated to `^2.0.0`: `ChartData` of the `gravity-charts` widget is the charts 2 type. The v1 options `xAxis/yAxis.maxPadding`, `ticks.pixelInterval`, `numberFormat.unit` and bar-x/bar-y `dataLabels.inside` are removed and ignored at runtime; use `padding.max`, `ticks.interval`, `units` and `dataLabels.placement`, or convert existing configurations with `migrateChartDataV1` / `inspectChartDataV1`, now re-exported from `@gravity-ui/chartkit/gravity-charts`.
* The `Yagr` type exported from `@gravity-ui/chartkit/yagr` is the chart instance type without the config type parameter (`Yagr<MyConfig>` becomes `Yagr`).
* Under `moduleResolution: node` (node10) the declarations need `skipLibCheck`, and the yagr and migration adapter types degrade to `any`; use `bundler`, `node16` or `nodenext` for full types. See [docs/migration-to-v9.md](https://github.com/gravity-ui/chartkit/blob/main/docs/migration-to-v9.md).

### Features

* update to `@gravity-ui/uikit` 8 ([#953](https://github.com/gravity-ui/chartkit/issues/953))
* build real CommonJS and strict ESM and compile to ES2022 like uikit 8 ([#957](https://github.com/gravity-ui/chartkit/issues/957))
* **deps:** update `@gravity-ui/charts` `1.73.0` -&gt; `2.0.0` ([#959](https://github.com/gravity-ui/chartkit/issues/959))
* **GravityCharts:** re-export the charts v1 migration adapter (`migrateChartDataV1`, `inspectChartDataV1`, `ChartDataV1`, `MigrationV1Result`, `MigrationV1Warning`) from `@gravity-ui/chartkit/gravity-charts` ([#959](https://github.com/gravity-ui/chartkit/issues/959))
* `npm run test:build` loads both builds in Node, compares their exports and type-checks a consumer under `nodenext`, `bundler` and `node` ([#957](https://github.com/gravity-ui/chartkit/issues/957), [#961](https://github.com/gravity-ui/chartkit/issues/961))
* release v9 ([#961](https://github.com/gravity-ui/chartkit/issues/961)) ([f72bc26](https://github.com/gravity-ui/chartkit/commit/f72bc26680a1c33687202180dceeee5f808f4e56))

### Bug Fixes

* **Yagr:** derive the `Yagr` type from a named export of `@gravity-ui/yagr`, so ESM consumers with `moduleResolution: nodenext` no longer get TS2709 or a silent `any` ([#961](https://github.com/gravity-ui/chartkit/issues/961))

### Performance Improvements

* replace lodash with es-toolkit ([#956](https://github.com/gravity-ui/chartkit/issues/956))

## [8.12.0](https://github.com/gravity-ui/chartkit/compare/v8.11.0...v8.12.0) (2026-11-03)


### Features

* **deps:** Update `@gravity-ui/charts` `1.72.0` -&gt; `1.73.0` ([#955](https://github.com/gravity-ui/chartkit/issues/955)) ([662ea96](https://github.com/gravity-ui/chartkit/commit/662ea96a905a349ff91bfeb965908018613ef89b))
* forward renderer reflow completion ([#948](https://github.com/gravity-ui/chartkit/issues/948)) ([c69398b](https://github.com/gravity-ui/chartkit/commit/c69398b86df9d339ace542d5d12e14b845ee7b71))
* **SplitTooltip:** add visibility control and persistent pane sizing ([#951](https://github.com/gravity-ui/chartkit/issues/951)) ([6a2361f](https://github.com/gravity-ui/chartkit/commit/6a2361f885c04b6d02d740985c4800b0ead86420))

## [8.11.0](https://github.com/gravity-ui/chartkit/compare/v8.10.1...v8.11.0) (2026-10-30)


### Features

* **deps:** Update `@gravity-ui/charts` `1.69.0` -&gt; `1.71.0` ([#949](https://github.com/gravity-ui/chartkit/issues/949)) ([f93556b](https://github.com/gravity-ui/chartkit/commit/f93556bdb452f9c90181bfac8b4504f0a51b46a0))

## [8.10.1](https://github.com/gravity-ui/chartkit/compare/v8.10.0...v8.10.1) (2026-10-22)


### Bug Fixes

* **Highcharts:** fix tooltip offset after scrolling a parent container ([#946](https://github.com/gravity-ui/chartkit/issues/946)) ([f3dfbf9](https://github.com/gravity-ui/chartkit/commit/f3dfbf9b25ded1ab4241e2334415435e2f19eb87))

## [8.10.0](https://github.com/gravity-ui/chartkit/compare/v8.9.0...v8.10.0) (2026-10-21)


### Features

* **deps:** Update `@gravity-ui/charts` `1.68.0` -&gt; `1.69.0` ([#944](https://github.com/gravity-ui/chartkit/issues/944)) ([4f1c545](https://github.com/gravity-ui/chartkit/commit/4f1c5457791a7f90f7e663f53c9c018fe54ba281))

## [8.9.0](https://github.com/gravity-ui/chartkit/compare/v8.8.0...v8.9.0) (2026-10-16)


### Features

* **deps:** Update `@gravity-ui/charts` `1.65.0` -&gt; `1.68.0` ([#942](https://github.com/gravity-ui/chartkit/issues/942)) ([5b694b6](https://github.com/gravity-ui/chartkit/commit/5b694b66f34944a141c67b1be98ebb8b1d5cfcbb))

## [8.8.0](https://github.com/gravity-ui/chartkit/compare/v8.7.0...v8.8.0) (2026-10-06)


### Features

* **deps:** Update `@gravity-ui/charts` `1.64.0` -&gt; `1.65.0` ([#940](https://github.com/gravity-ui/chartkit/issues/940)) ([6e4e4cc](https://github.com/gravity-ui/chartkit/commit/6e4e4cc0d78087d9bfe72d9c8a267679e091f924))

## [8.7.0](https://github.com/gravity-ui/chartkit/compare/v8.6.0...v8.7.0) (2026-10-05)


### Features

* **deps:** Update `@gravity-ui/charts` `1.63.0` -&gt; `1.64.0` ([#938](https://github.com/gravity-ui/chartkit/issues/938)) ([0454fb1](https://github.com/gravity-ui/chartkit/commit/0454fb102765f0741c2f63b8c425a5f3f4642b01))

## [8.6.0](https://github.com/gravity-ui/chartkit/compare/v8.5.0...v8.6.0) (2026-10-01)


### Features

* **deps:** Update `@gravity-ui/charts` `1.62.0` -&gt; `1.63.0` ([#936](https://github.com/gravity-ui/chartkit/issues/936)) ([3eb7dd0](https://github.com/gravity-ui/chartkit/commit/3eb7dd0eeaf0692b8b35324c285c55c8dcc61727))

## [8.5.0](https://github.com/gravity-ui/chartkit/compare/v8.4.0...v8.5.0) (2026-09-30)


### Features

* **deps:** Update `@gravity-ui/charts` `1.61.0` -&gt; `1.62.0` ([#934](https://github.com/gravity-ui/chartkit/issues/934)) ([2fc2afa](https://github.com/gravity-ui/chartkit/commit/2fc2afab94bd9b8a0540dd2ccaac25d2b7f1adb4))

## [8.4.0](https://github.com/gravity-ui/chartkit/compare/v8.3.0...v8.4.0) (2026-09-25)


### Features

* **deps:** Update `@gravity-ui/charts` `1.60.0` -&gt; `1.61.0` ([#932](https://github.com/gravity-ui/chartkit/issues/932)) ([18aec1d](https://github.com/gravity-ui/chartkit/commit/18aec1dd05b9ed86968b4777887f545efeee8819))

## [8.3.0](https://github.com/gravity-ui/chartkit/compare/v8.2.1...v8.3.0) (2026-09-21)


### Features

* **deps:** Update `@gravity-ui/charts` `1.59.1` -&gt; `1.60.0` ([#930](https://github.com/gravity-ui/chartkit/issues/930)) ([f8b5f60](https://github.com/gravity-ui/chartkit/commit/f8b5f60c41adba8179660c563466b06399aba8cd))

## [8.2.1](https://github.com/gravity-ui/chartkit/compare/v8.2.0...v8.2.1) (2026-09-03)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.59.0` -&gt; `1.59.1` ([#928](https://github.com/gravity-ui/chartkit/issues/928)) ([aa613f8](https://github.com/gravity-ui/chartkit/commit/aa613f81bf0c1c3ba33b99f39e923f96cadaf91b))

## [8.2.0](https://github.com/gravity-ui/chartkit/compare/v8.1.0...v8.2.0) (2026-09-01)


### Features

* **deps:** Update `@gravity-ui/charts` `1.58.0` -&gt; `1.59.0` ([#926](https://github.com/gravity-ui/chartkit/issues/926)) ([1c10166](https://github.com/gravity-ui/chartkit/commit/1c10166fea042a756baefe3458b8ebf5506abd08))

## [8.1.0](https://github.com/gravity-ui/chartkit/compare/v8.0.1...v8.1.0) (2026-08-28)


### Features

* **deps:** Update `@gravity-ui/charts` `1.57.3` -&gt; `1.58.0` ([#924](https://github.com/gravity-ui/chartkit/issues/924)) ([4e7d11f](https://github.com/gravity-ui/chartkit/commit/4e7d11ffa51d0c1a3e0f545b3f408797e400b7eb))

## [8.0.1](https://github.com/gravity-ui/chartkit/compare/v8.0.0...v8.0.1) (2026-08-12)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.57.2` -&gt; `1.57.3` ([#922](https://github.com/gravity-ui/chartkit/issues/922)) ([e1009a7](https://github.com/gravity-ui/chartkit/commit/e1009a75c60b057ba89d905bd4d0dc04b9f0bd86))

## [8.0.0](https://github.com/gravity-ui/chartkit/compare/v7.62.1...v8.0.0) (2026-08-10)


### ⚠ BREAKING CHANGES

* **deps:** update @gravity-ui/yagr to v5 ([#919](https://github.com/gravity-ui/chartkit/issues/919))

## [7.62.1](https://github.com/gravity-ui/chartkit/compare/v7.62.0...v7.62.1) (2026-08-06)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.57.1` -&gt; `1.57.2` ([#917](https://github.com/gravity-ui/chartkit/issues/917)) ([5420278](https://github.com/gravity-ui/chartkit/commit/5420278eb7332e51a6a45d60d8e8ec7fce8a6ee9))

## [7.62.0](https://github.com/gravity-ui/chartkit/compare/v7.61.0...v7.62.0) (2026-07-31)


### Features

* extract reusable SplitTooltip component ([#914](https://github.com/gravity-ui/chartkit/issues/914)) ([4f7a8f2](https://github.com/gravity-ui/chartkit/commit/4f7a8f2eed60fcd833c0e15728f9541f9ce3d1cf))

## [7.61.0](https://github.com/gravity-ui/chartkit/compare/v7.60.5...v7.61.0) (2026-07-28)


### Features

* **deps:** Update `@gravity-ui/charts` `1.56.1` -&gt; `1.57.1` ([#913](https://github.com/gravity-ui/chartkit/issues/913)) ([499a129](https://github.com/gravity-ui/chartkit/commit/499a1297e59c6e782f4e031689e9e1c600fba456))


### Bug Fixes

* remove baseUrl, use relative imports ([#910](https://github.com/gravity-ui/chartkit/issues/910)) ([815f93d](https://github.com/gravity-ui/chartkit/commit/815f93d316d4e8adb281b61b1e39ad361138f262))

## [7.60.5](https://github.com/gravity-ui/chartkit/compare/v7.60.4...v7.60.5) (2026-07-07)


### Bug Fixes

* **deps:** Update `@gravity-ui/yagr` `4.13.6` -&gt; `4.13.8` ([#908](https://github.com/gravity-ui/chartkit/issues/908)) ([79e6e92](https://github.com/gravity-ui/chartkit/commit/79e6e92f123d3bf0f9d17ed5983e45b75d6da7f4))

## [7.60.4](https://github.com/gravity-ui/chartkit/compare/v7.60.3...v7.60.4) (2026-07-02)


### Bug Fixes

* **deps:** Update `@gravity-ui/yagr` `4.13.4` -&gt; `4.13.6` ([#903](https://github.com/gravity-ui/chartkit/issues/903)) ([9a65849](https://github.com/gravity-ui/chartkit/commit/9a65849d3e130a613021cce88202d29127b13e1a))

## [7.60.3](https://github.com/gravity-ui/chartkit/compare/v7.60.2...v7.60.3) (2026-06-19)


### Bug Fixes

* **gravity-charts:** add tooltip.rows to splitPaneTooltip ([#900](https://github.com/gravity-ui/chartkit/issues/900)) ([6376215](https://github.com/gravity-ui/chartkit/commit/63762158b5507de585017e29cd95055ee193285f))

## [7.60.2](https://github.com/gravity-ui/chartkit/compare/v7.60.1...v7.60.2) (2026-06-17)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.56.0` -&gt; `1.56.1` ([#898](https://github.com/gravity-ui/chartkit/issues/898)) ([e4d3c8b](https://github.com/gravity-ui/chartkit/commit/e4d3c8bc7cf3932acd0f208af9d18fbd81e35dad))

## [7.60.1](https://github.com/gravity-ui/chartkit/compare/v7.60.0...v7.60.1) (2026-06-15)


### Bug Fixes

* **highcharts:** keep tooltip formatter override stable across re-renders ([#894](https://github.com/gravity-ui/chartkit/issues/894)) ([c9abd09](https://github.com/gravity-ui/chartkit/commit/c9abd097d82a282c85199f184250b470498c7e25))

## [7.60.0](https://github.com/gravity-ui/chartkit/compare/v7.59.1...v7.60.0) (2026-06-11)


### Features

* **deps:** Update `@gravity-ui/charts` `1.55.2` -&gt; `1.56.0` ([#892](https://github.com/gravity-ui/chartkit/issues/892)) ([e8693f0](https://github.com/gravity-ui/chartkit/commit/e8693f0893bccdb0973f9349cce7168333a71a96))

## [7.59.1](https://github.com/gravity-ui/chartkit/compare/v7.59.0...v7.59.1) (2026-06-11)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.55.1` -&gt; `1.55.2` ([#890](https://github.com/gravity-ui/chartkit/issues/890)) ([af67fcd](https://github.com/gravity-ui/chartkit/commit/af67fcd02f6a7cf0fd28f9aa44d1568497cd77e8))

## [7.59.0](https://github.com/gravity-ui/chartkit/compare/v7.58.0...v7.59.0) (2026-06-05)


### Features

* support React 19 ([#887](https://github.com/gravity-ui/chartkit/issues/887)) ([ef037d9](https://github.com/gravity-ui/chartkit/commit/ef037d988b03a5e2f55bb43a4839df0b20f5a495))


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.55.0` -&gt; `1.55.1` ([#889](https://github.com/gravity-ui/chartkit/issues/889)) ([0654e3a](https://github.com/gravity-ui/chartkit/commit/0654e3a02323de4e9fa63a34b65784f4be5ae9ea))

## [7.58.0](https://github.com/gravity-ui/chartkit/compare/v7.57.0...v7.58.0) (2026-06-04)


### Features

* **deps:** Update `@gravity-ui/charts` `1.54.0` -&gt; `1.55.0` ([#885](https://github.com/gravity-ui/chartkit/issues/885)) ([36c49f3](https://github.com/gravity-ui/chartkit/commit/36c49f3bf101ea5b803484e2f480af3f0202b413))

## [7.57.0](https://github.com/gravity-ui/chartkit/compare/v7.56.3...v7.57.0) (2026-06-03)


### Features

* **deps:** Update `@gravity-ui/charts` `1.53.3` -&gt; `1.54.0` ([#883](https://github.com/gravity-ui/chartkit/issues/883)) ([65ecf85](https://github.com/gravity-ui/chartkit/commit/65ecf853f6606a5935532bc6eeff84a49102a07e))

## [7.56.3](https://github.com/gravity-ui/chartkit/compare/v7.56.2...v7.56.3) (2026-06-01)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.53.2` -&gt; `1.53.3` ([#881](https://github.com/gravity-ui/chartkit/issues/881)) ([965ca55](https://github.com/gravity-ui/chartkit/commit/965ca55563c569c97943a0e8345fc332ce707168))

## [7.56.2](https://github.com/gravity-ui/chartkit/compare/v7.56.1...v7.56.2) (2026-05-27)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.53.1` -&gt; `1.53.2` ([#879](https://github.com/gravity-ui/chartkit/issues/879)) ([3e29b5c](https://github.com/gravity-ui/chartkit/commit/3e29b5c31fd0450d24b74ff5e4bf1e2f558f3add))

## [7.56.1](https://github.com/gravity-ui/chartkit/compare/v7.56.0...v7.56.1) (2026-05-25)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.53.0` -&gt; `1.53.1` ([#877](https://github.com/gravity-ui/chartkit/issues/877)) ([ca26f86](https://github.com/gravity-ui/chartkit/commit/ca26f86d6a7c2d680a3cc100ee45ea9606d5a707))

## [7.56.0](https://github.com/gravity-ui/chartkit/compare/v7.55.1...v7.56.0) (2026-05-25)


### Features

* **deps:** Update `@gravity-ui/charts` `1.52.1` -&gt; `1.53.0` ([#874](https://github.com/gravity-ui/chartkit/issues/874)) ([6ed912b](https://github.com/gravity-ui/chartkit/commit/6ed912b06ddef71bb274e49c7444ec1a38e3545c))

## [7.55.1](https://github.com/gravity-ui/chartkit/compare/v7.55.0...v7.55.1) (2026-05-15)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.52.0` -&gt; `1.52.1` ([#872](https://github.com/gravity-ui/chartkit/issues/872)) ([c14b378](https://github.com/gravity-ui/chartkit/commit/c14b378459d365ce59c11548f340167d7974f575))

## [7.55.0](https://github.com/gravity-ui/chartkit/compare/v7.54.0...v7.55.0) (2026-05-13)


### Features

* **deps:** Update `@gravity-ui/charts` `1.51.8` -&gt; `1.52.0` ([#870](https://github.com/gravity-ui/chartkit/issues/870)) ([9c4f208](https://github.com/gravity-ui/chartkit/commit/9c4f2082ae729a55d733ffcc808b0d0278becd9e))

## [7.54.0](https://github.com/gravity-ui/chartkit/compare/v7.53.4...v7.54.0) (2026-05-07)


### Features

* **deps:** Update `@gravity-ui/yagr` `4.11.0` -&gt; `4.13.4` ([#868](https://github.com/gravity-ui/chartkit/issues/868)) ([cdca564](https://github.com/gravity-ui/chartkit/commit/cdca5640d05ff4d44acb8e199e9fb415afdbb82c))

## [7.53.4](https://github.com/gravity-ui/chartkit/compare/v7.53.3...v7.53.4) (2026-05-07)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.51.7` -&gt; `1.51.8` ([#865](https://github.com/gravity-ui/chartkit/issues/865)) ([ce2b07d](https://github.com/gravity-ui/chartkit/commit/ce2b07d76119fd79c31dc6ba4febe05a8c27ecd0))

## [7.53.3](https://github.com/gravity-ui/chartkit/compare/v7.53.2...v7.53.3) (2026-05-07)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.51.3` -&gt; `1.51.7` ([#863](https://github.com/gravity-ui/chartkit/issues/863)) ([d5b705b](https://github.com/gravity-ui/chartkit/commit/d5b705be1b1ce4695439f1f905067de81e5bca86))

## [7.53.2](https://github.com/gravity-ui/chartkit/compare/v7.53.1...v7.53.2) (2026-05-06)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.51.1` -&gt; `1.51.3` ([#860](https://github.com/gravity-ui/chartkit/issues/860)) ([7459f4e](https://github.com/gravity-ui/chartkit/commit/7459f4e5aba630bc28124d8a363e61b030ad4bb0))

## [7.53.1](https://github.com/gravity-ui/chartkit/compare/v7.53.0...v7.53.1) (2026-05-04)


### Bug Fixes

* **comments:** redraw comments on zoom/unzoom for non-highstock charts ([#857](https://github.com/gravity-ui/chartkit/issues/857)) ([7579c9a](https://github.com/gravity-ui/chartkit/commit/7579c9ae94714701fbe3bf983562e6a85c0a2f25))
* **deps:** Update `@gravity-ui/charts` `1.51.0` -&gt; `1.51.1` ([#858](https://github.com/gravity-ui/chartkit/issues/858)) ([687b0ca](https://github.com/gravity-ui/chartkit/commit/687b0cacf212e4ff1b11bf6740f92fb13b0c6fb6))

## [7.53.0](https://github.com/gravity-ui/chartkit/compare/v7.52.0...v7.53.0) (2026-04-29)


### Features

* **deps:** Update `@gravity-ui/charts` `1.50.0` -&gt; `1.51.0` ([#855](https://github.com/gravity-ui/chartkit/issues/855)) ([4370072](https://github.com/gravity-ui/chartkit/commit/43700728c0337272f252f09e8b94a581728376b8))

## [7.52.0](https://github.com/gravity-ui/chartkit/compare/v7.51.1...v7.52.0) (2026-04-27)


### Features

* **deps:** Update `@gravity-ui/charts` `1.49.1` -&gt; `1.50.0` ([#853](https://github.com/gravity-ui/chartkit/issues/853)) ([1fe98b3](https://github.com/gravity-ui/chartkit/commit/1fe98b342682da667270c428b2c62e241741c2b8))

## [7.51.1](https://github.com/gravity-ui/chartkit/compare/v7.51.0...v7.51.1) (2026-04-23)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.49.0` -&gt; `1.49.1` ([#851](https://github.com/gravity-ui/chartkit/issues/851)) ([99e1842](https://github.com/gravity-ui/chartkit/commit/99e1842d32a356f869f86926e3f1ebe5003f9f4d))

## [7.51.0](https://github.com/gravity-ui/chartkit/compare/v7.50.3...v7.51.0) (2026-04-23)


### Features

* **deps:** Update `@gravity-ui/charts` `1.48.3` -&gt; `1.49.0` ([#849](https://github.com/gravity-ui/chartkit/issues/849)) ([a548e42](https://github.com/gravity-ui/chartkit/commit/a548e42e094e09ec0b84f55241eb6da37472f715))

## [7.50.3](https://github.com/gravity-ui/chartkit/compare/v7.50.2...v7.50.3) (2026-04-22)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.48.2` -&gt; `1.48.3` ([#847](https://github.com/gravity-ui/chartkit/issues/847)) ([5f013d7](https://github.com/gravity-ui/chartkit/commit/5f013d74b3ac599423a2cb120f4d63beecf25df5))

## [7.50.2](https://github.com/gravity-ui/chartkit/compare/v7.50.1...v7.50.2) (2026-04-21)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.48.1` -&gt; `1.48.2` ([#845](https://github.com/gravity-ui/chartkit/issues/845)) ([6aecc3c](https://github.com/gravity-ui/chartkit/commit/6aecc3c6614f74d5e613bd285d01a81e5d8f7bad))

## [7.50.1](https://github.com/gravity-ui/chartkit/compare/v7.50.0...v7.50.1) (2026-04-20)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.48.0` -&gt; `1.48.1` ([#843](https://github.com/gravity-ui/chartkit/issues/843)) ([91f7c1e](https://github.com/gravity-ui/chartkit/commit/91f7c1e473c8592ec08f1e24956bcb376f89500c))

## [7.50.0](https://github.com/gravity-ui/chartkit/compare/v7.49.0...v7.50.0) (2026-04-16)


### Features

* **deps:** Update `@gravity-ui/charts` `1.47.0` -&gt; `1.48.0` ([#841](https://github.com/gravity-ui/chartkit/issues/841)) ([20f6dc6](https://github.com/gravity-ui/chartkit/commit/20f6dc69c6148eebc56db124871d333274345276))

## [7.49.0](https://github.com/gravity-ui/chartkit/compare/v7.48.1...v7.49.0) (2026-04-14)


### Features

* **deps:** Update `@gravity-ui/charts` `1.46.1` -&gt; `1.47.0` ([#839](https://github.com/gravity-ui/chartkit/issues/839)) ([8cb594e](https://github.com/gravity-ui/chartkit/commit/8cb594ed1e65e0df15056fa14910376fdbeb105c))

## [7.48.1](https://github.com/gravity-ui/chartkit/compare/v7.48.0...v7.48.1) (2026-04-08)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.46.0` -&gt; `1.46.1` ([#837](https://github.com/gravity-ui/chartkit/issues/837)) ([237e794](https://github.com/gravity-ui/chartkit/commit/237e7943a101b0dce863ba6fbdd346921ba8b928))

## [7.48.0](https://github.com/gravity-ui/chartkit/compare/v7.47.0...v7.48.0) (2026-04-03)


### Features

* **deps:** Update `@gravity-ui/charts` `1.45.0` -&gt; `1.46.0` ([#835](https://github.com/gravity-ui/chartkit/issues/835)) ([8062f91](https://github.com/gravity-ui/chartkit/commit/8062f917a0c8fc6c4818dcba9a8b1f0510d3e19f))

## [7.47.0](https://github.com/gravity-ui/chartkit/compare/v7.46.0...v7.47.0) (2026-04-02)


### Features

* **deps:** Update `@gravity-ui/charts` `1.44.0` -&gt; `1.45.0` ([#833](https://github.com/gravity-ui/chartkit/issues/833)) ([e25cc98](https://github.com/gravity-ui/chartkit/commit/e25cc9867a2aa7cb15e1d7620c57a2a91e254941))

## [7.46.0](https://github.com/gravity-ui/chartkit/compare/v7.45.1...v7.46.0) (2026-04-01)


### Features

* **deps:** Update `@gravity-ui/charts` `1.43.1` -&gt; `1.44.0` ([#831](https://github.com/gravity-ui/chartkit/issues/831)) ([5d79975](https://github.com/gravity-ui/chartkit/commit/5d79975ccedc0862527f38c4ae1f9167f953718c))

## [7.45.1](https://github.com/gravity-ui/chartkit/compare/v7.45.0...v7.45.1) (2026-03-31)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.43.0` -&gt; `1.43.1` ([#829](https://github.com/gravity-ui/chartkit/issues/829)) ([05cdb8c](https://github.com/gravity-ui/chartkit/commit/05cdb8cedb4ceaee67dff8f03faca0fb90e4095e))

## [7.45.0](https://github.com/gravity-ui/chartkit/compare/v7.44.3...v7.45.0) (2026-03-30)


### Features

* **deps:** Update `@gravity-ui/charts` `1.42.4` -&gt; `1.43.0` ([#827](https://github.com/gravity-ui/chartkit/issues/827)) ([28c411f](https://github.com/gravity-ui/chartkit/commit/28c411fcaed5214cc9b7e007325bb83ae24e1236))

## [7.44.3](https://github.com/gravity-ui/chartkit/compare/v7.44.2...v7.44.3) (2026-03-27)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.42.3` -&gt; `1.42.4` ([#825](https://github.com/gravity-ui/chartkit/issues/825)) ([0e9088f](https://github.com/gravity-ui/chartkit/commit/0e9088f1803012977d265eeaa78d9c5a72e5674d))

## [7.44.2](https://github.com/gravity-ui/chartkit/compare/v7.44.1...v7.44.2) (2026-03-27)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.42.2` -&gt; `1.42.3` ([#823](https://github.com/gravity-ui/chartkit/issues/823)) ([9fe4351](https://github.com/gravity-ui/chartkit/commit/9fe4351a108dc3585e58ea02363a34217669a52e))

## [7.44.1](https://github.com/gravity-ui/chartkit/compare/v7.44.0...v7.44.1) (2026-03-24)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.42.0` -&gt; `1.42.2` ([#822](https://github.com/gravity-ui/chartkit/issues/822)) ([6116496](https://github.com/gravity-ui/chartkit/commit/61164963778c119d42d3900144c69834276f74a8))
* **Highcharts:** fix drillOnClick event ([#819](https://github.com/gravity-ui/chartkit/issues/819)) ([d15e6e8](https://github.com/gravity-ui/chartkit/commit/d15e6e8800b3e0f931a93a87c1f9bbd7e8129187))

## [7.44.0](https://github.com/gravity-ui/chartkit/compare/v7.43.1...v7.44.0) (2026-03-20)


### Features

* **deps:** Update `@gravity-ui/charts` `1.41.1` -&gt; `1.42.0` ([#817](https://github.com/gravity-ui/chartkit/issues/817)) ([c9be577](https://github.com/gravity-ui/chartkit/commit/c9be577b22ac7c48e4bda98be06dd73579b8fbde))
* **gravity-charts:** improve split tooltip UX ([#815](https://github.com/gravity-ui/chartkit/issues/815)) ([f8cb605](https://github.com/gravity-ui/chartkit/commit/f8cb60515416224fc7512ffb2b28bb6c520921f5))

## [7.43.1](https://github.com/gravity-ui/chartkit/compare/v7.43.0...v7.43.1) (2026-03-18)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.41.0` -&gt; `1.41.1` ([#812](https://github.com/gravity-ui/chartkit/issues/812)) ([289ab6c](https://github.com/gravity-ui/chartkit/commit/289ab6c23fd4143f2d796ecb8a1aa4159bb551c7))

## [7.43.0](https://github.com/gravity-ui/chartkit/compare/v7.42.2...v7.43.0) (2026-03-16)


### Features

* **deps:** Update `@gravity-ui/charts` `1.40.0` -&gt; `1.41.0` ([#810](https://github.com/gravity-ui/chartkit/issues/810)) ([ae937c4](https://github.com/gravity-ui/chartkit/commit/ae937c48e95b35a34f3fbe2facbbb6f0e1ac6a9b))

## [7.42.2](https://github.com/gravity-ui/chartkit/compare/v7.42.1...v7.42.2) (2026-03-13)


### Bug Fixes

* **build:** exclude test and story files from gulp compilation, add build CI check ([#808](https://github.com/gravity-ui/chartkit/issues/808)) ([934d223](https://github.com/gravity-ui/chartkit/commit/934d223003a98100bb4bad1a42c74b81c181310b))

## [7.42.1](https://github.com/gravity-ui/chartkit/compare/v7.42.0...v7.42.1) (2026-03-13)


### Bug Fixes

* bump version ([91475f3](https://github.com/gravity-ui/chartkit/commit/91475f3840a3c89abe4ebf2b7a3f5a053692891f))

## [7.42.0](https://github.com/gravity-ui/chartkit/compare/v7.41.5...v7.42.0) (2026-03-13)


### Features

* **deps:** Update `@gravity-ui/charts` `1.38.7` -&gt; `1.39.0` ([#803](https://github.com/gravity-ui/chartkit/issues/803)) ([25abfef](https://github.com/gravity-ui/chartkit/commit/25abfef3f4d7e5992a8e48b1309bbae60354cffc))
* **deps:** Update `@gravity-ui/charts` `1.39.1` -&gt; `1.40.0` ([#806](https://github.com/gravity-ui/chartkit/issues/806)) ([042b5d4](https://github.com/gravity-ui/chartkit/commit/042b5d445e6ac7ac4565eb236c03a643ce3945ae))


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.39.0` -&gt; `1.39.1` ([#805](https://github.com/gravity-ui/chartkit/issues/805)) ([e831b66](https://github.com/gravity-ui/chartkit/commit/e831b66a9d7c438b19cf7650d1d1e2a95a4ea7ac))

## [7.41.5](https://github.com/gravity-ui/chartkit/compare/v7.41.4...v7.41.5) (2026-03-11)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.38.6` -&gt; `1.38.7` ([#799](https://github.com/gravity-ui/chartkit/issues/799)) ([c1fddcb](https://github.com/gravity-ui/chartkit/commit/c1fddcb84e240612e7785b830009cdc58cc04cc9))

## [7.41.4](https://github.com/gravity-ui/chartkit/compare/v7.41.3...v7.41.4) (2026-03-11)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.38.5` -&gt; `1.38.6` ([#797](https://github.com/gravity-ui/chartkit/issues/797)) ([bfc06c3](https://github.com/gravity-ui/chartkit/commit/bfc06c383b303b32d39bd9f30f63a4c803b90b17))

## [7.41.3](https://github.com/gravity-ui/chartkit/compare/v7.41.2...v7.41.3) (2026-03-10)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.38.4` -&gt; `1.38.5` ([#795](https://github.com/gravity-ui/chartkit/issues/795)) ([3394a1c](https://github.com/gravity-ui/chartkit/commit/3394a1c4e6e6b9f133fcada56f261ef6f21707e6))

## [7.41.2](https://github.com/gravity-ui/chartkit/compare/v7.41.1...v7.41.2) (2026-03-08)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.38.3` -&gt; `1.38.4` ([#792](https://github.com/gravity-ui/chartkit/issues/792)) ([a7dec85](https://github.com/gravity-ui/chartkit/commit/a7dec85f7a142d6b972c3a492eea04cda35b7ac5))

## [7.41.1](https://github.com/gravity-ui/chartkit/compare/v7.41.0...v7.41.1) (2026-03-07)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.38.2` -&gt; `1.38.3` ([#788](https://github.com/gravity-ui/chartkit/issues/788)) ([0d87c22](https://github.com/gravity-ui/chartkit/commit/0d87c2212e1bf37523d12a04c54e3380995768b1))

## [7.41.0](https://github.com/gravity-ui/chartkit/compare/v7.40.1...v7.41.0) (2026-03-06)


### Features

* **deps:** Update `@gravity-ui/charts` `1.37.2` -&gt; `1.38.0` ([#784](https://github.com/gravity-ui/chartkit/issues/784)) ([11f401d](https://github.com/gravity-ui/chartkit/commit/11f401db75a54a8d6d6979d069e7ab5d90b84de4))


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.38.0` -&gt; `1.38.2` ([#787](https://github.com/gravity-ui/chartkit/issues/787)) ([9b64385](https://github.com/gravity-ui/chartkit/commit/9b643850ff90285d00c1b1a16764bb6adbd871e3))
* **GravityCharts plugin:** fix split tooltip header formatting and preserve tooltip on mouse leave ([#786](https://github.com/gravity-ui/chartkit/issues/786)) ([ed771c9](https://github.com/gravity-ui/chartkit/commit/ed771c908bf6a98c2faa2bf0cacd523a553c134d))

## [7.40.1](https://github.com/gravity-ui/chartkit/compare/v7.40.0...v7.40.1) (2026-03-05)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.37.1` -&gt; `1.37.2` ([#781](https://github.com/gravity-ui/chartkit/issues/781)) ([6cffba6](https://github.com/gravity-ui/chartkit/commit/6cffba65ec683a0fae89f89d30ac721adceb0453))

## [7.40.0](https://github.com/gravity-ui/chartkit/compare/v7.39.0...v7.40.0) (2026-03-04)


### Features

* **deps:** Update `@gravity-ui/charts` `1.36.0` -&gt; `1.37.1` ([#780](https://github.com/gravity-ui/chartkit/issues/780)) ([425a398](https://github.com/gravity-ui/chartkit/commit/425a39865fe52e0687fcf99e4118906318ac0524))
* **GravityCharts plugin:** add ChartTooltipContent re-export ([#778](https://github.com/gravity-ui/chartkit/issues/778)) ([4590e00](https://github.com/gravity-ui/chartkit/commit/4590e007b502248122d7f3251d62f8295c501da5))

## [7.39.0](https://github.com/gravity-ui/chartkit/compare/v7.38.2...v7.39.0) (2026-03-04)


### Features

* **deps:** Update `@gravity-ui/charts` `1.35.2` -&gt; `1.36.0` ([#776](https://github.com/gravity-ui/chartkit/issues/776)) ([699fdd8](https://github.com/gravity-ui/chartkit/commit/699fdd824589ca571f704767354689fd6c058f33))

## [7.38.2](https://github.com/gravity-ui/chartkit/compare/v7.38.1...v7.38.2) (2026-03-03)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.35.1` -&gt; `1.35.2` ([#774](https://github.com/gravity-ui/chartkit/issues/774)) ([175a5df](https://github.com/gravity-ui/chartkit/commit/175a5dfefda628da2d2d8781deb7bd7d06c0d835))

## [7.38.1](https://github.com/gravity-ui/chartkit/compare/v7.38.0...v7.38.1) (2026-03-02)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.35.0` -&gt; `1.35.1` ([#772](https://github.com/gravity-ui/chartkit/issues/772)) ([998a2ae](https://github.com/gravity-ui/chartkit/commit/998a2aed948f622fe86e2e5aa166a19d4348138f))

## [7.38.0](https://github.com/gravity-ui/chartkit/compare/v7.37.9...v7.38.0) (2026-02-26)


### Features

* **deps:** Update `@gravity-ui/charts` `1.34.10` -&gt; `1.35.0` ([#770](https://github.com/gravity-ui/chartkit/issues/770)) ([0a6a69f](https://github.com/gravity-ui/chartkit/commit/0a6a69f74b2e31c593639931c8a37e9e58ae059a))

## [7.37.9](https://github.com/gravity-ui/chartkit/compare/v7.37.8...v7.37.9) (2026-02-25)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.9` -&gt; `1.34.10` ([#768](https://github.com/gravity-ui/chartkit/issues/768)) ([f22e6a5](https://github.com/gravity-ui/chartkit/commit/f22e6a5299d8253475fbcf5ae5e740211d6f8c48))

## [7.37.8](https://github.com/gravity-ui/chartkit/compare/v7.37.7...v7.37.8) (2026-02-24)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.7` -&gt; `1.34.9` ([#766](https://github.com/gravity-ui/chartkit/issues/766)) ([470f831](https://github.com/gravity-ui/chartkit/commit/470f831f7382b96ed4edd7a2d5cbea3da45e0d6a))

## [7.37.7](https://github.com/gravity-ui/chartkit/compare/v7.37.6...v7.37.7) (2026-02-19)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.6` -&gt; `1.34.7` ([#764](https://github.com/gravity-ui/chartkit/issues/764)) ([7bf62ef](https://github.com/gravity-ui/chartkit/commit/7bf62ef95f47a3522f4495f9718b8de073b8a3d6))

## [7.37.6](https://github.com/gravity-ui/chartkit/compare/v7.37.5...v7.37.6) (2026-02-19)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.5` -&gt; `1.34.6` ([#762](https://github.com/gravity-ui/chartkit/issues/762)) ([4d19bfb](https://github.com/gravity-ui/chartkit/commit/4d19bfbb1dc1bbd9785e9dedb9381948cce63c87))

## [7.37.5](https://github.com/gravity-ui/chartkit/compare/v7.37.4...v7.37.5) (2026-02-17)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.4` -&gt; `1.34.5` ([#760](https://github.com/gravity-ui/chartkit/issues/760)) ([8b0cb8b](https://github.com/gravity-ui/chartkit/commit/8b0cb8b796f3457e069d34db335e5ae65f3c001b))

## [7.37.4](https://github.com/gravity-ui/chartkit/compare/v7.37.3...v7.37.4) (2026-02-16)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.3` -&gt; `1.34.4` ([#758](https://github.com/gravity-ui/chartkit/issues/758)) ([edb7aa0](https://github.com/gravity-ui/chartkit/commit/edb7aa0813720e84709c3f2b1991437f93d0cf04))

## [7.37.3](https://github.com/gravity-ui/chartkit/compare/v7.37.2...v7.37.3) (2026-02-12)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.2` -&gt; `1.34.3` ([#756](https://github.com/gravity-ui/chartkit/issues/756)) ([b53049c](https://github.com/gravity-ui/chartkit/commit/b53049c89a46339e2578d71c31a454e76cf2a26f))

## [7.37.2](https://github.com/gravity-ui/chartkit/compare/v7.37.1...v7.37.2) (2026-02-10)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.1` -&gt; `1.34.2` ([#754](https://github.com/gravity-ui/chartkit/issues/754)) ([cc5989c](https://github.com/gravity-ui/chartkit/commit/cc5989c01a0ef82d769cf8c9fbf712f924fc6a77))

## [7.37.1](https://github.com/gravity-ui/chartkit/compare/v7.37.0...v7.37.1) (2026-01-29)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.34.0` -&gt; `1.34.1` ([#752](https://github.com/gravity-ui/chartkit/issues/752)) ([cf27af8](https://github.com/gravity-ui/chartkit/commit/cf27af8b78ff5ff8f16a6161c6b416c28c47d24c))

## [7.37.0](https://github.com/gravity-ui/chartkit/compare/v7.36.0...v7.37.0) (2026-01-28)


### Features

* **deps:** Update `@gravity-ui/charts` `1.33.0` -&gt; `1.34.0` ([#750](https://github.com/gravity-ui/chartkit/issues/750)) ([65392e3](https://github.com/gravity-ui/chartkit/commit/65392e3338f94c5c72ff31ad82ae605ca3c2c5bc))

## [7.36.0](https://github.com/gravity-ui/chartkit/compare/v7.35.1...v7.36.0) (2026-01-23)


### Features

* **deps:** Update `@gravity-ui/charts` `1.32.1` -&gt; `1.33.0` ([#748](https://github.com/gravity-ui/chartkit/issues/748)) ([8d96b28](https://github.com/gravity-ui/chartkit/commit/8d96b28b52c6389340431ff357784e0ac45a94ea))

## [7.35.1](https://github.com/gravity-ui/chartkit/compare/v7.35.0...v7.35.1) (2026-01-21)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.32.0` -&gt; `1.32.1` ([#746](https://github.com/gravity-ui/chartkit/issues/746)) ([e7ccf26](https://github.com/gravity-ui/chartkit/commit/e7ccf2619628fc38296341fe0e16c4e0e16c9882))

## [7.35.0](https://github.com/gravity-ui/chartkit/compare/v7.34.0...v7.35.0) (2026-01-20)


### Features

* **deps:** Update `@gravity-ui/charts` `1.31.0` -&gt; `1.32.0` ([#743](https://github.com/gravity-ui/chartkit/issues/743)) ([4a05411](https://github.com/gravity-ui/chartkit/commit/4a054110c9776362b11bac8af9ae69f7d2c42670))


### Bug Fixes

* use onReady instead of onResize for the gravityCharts widget ([#745](https://github.com/gravity-ui/chartkit/issues/745)) ([c897d76](https://github.com/gravity-ui/chartkit/commit/c897d76e1492c2e910f2a961de3ea4428a8dbc74))

## [7.34.0](https://github.com/gravity-ui/chartkit/compare/v7.33.1...v7.34.0) (2026-01-19)


### Features

* **deps:** Update `@gravity-ui/charts` `1.30.1` -&gt; `1.31.0` ([#741](https://github.com/gravity-ui/chartkit/issues/741)) ([ca64eb2](https://github.com/gravity-ui/chartkit/commit/ca64eb29ffa476bfbf8cc00cbc60bfdfe7f692fb))

## [7.33.1](https://github.com/gravity-ui/chartkit/compare/v7.33.0...v7.33.1) (2026-01-15)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.30.0` -&gt; `1.30.1` ([#739](https://github.com/gravity-ui/chartkit/issues/739)) ([db1165d](https://github.com/gravity-ui/chartkit/commit/db1165d980fdc88f3f69eba0c03cc521a1e0fab1))

## [7.33.0](https://github.com/gravity-ui/chartkit/compare/v7.32.0...v7.33.0) (2026-01-13)


### Features

* **deps:** Update `@gravity-ui/charts` `1.29.0` -&gt; `1.30.0` ([#737](https://github.com/gravity-ui/chartkit/issues/737)) ([65d795d](https://github.com/gravity-ui/chartkit/commit/65d795d7fc562db6357b327ff66377463cc8a5fa))

## [7.32.0](https://github.com/gravity-ui/chartkit/compare/v7.31.2...v7.32.0) (2026-01-12)


### Features

* **deps:** Update `@gravity-ui/charts` `1.28.2` -&gt; `1.29.0` ([#735](https://github.com/gravity-ui/chartkit/issues/735)) ([47ae9b2](https://github.com/gravity-ui/chartkit/commit/47ae9b249fb58e023b9482e49a4f8db8e0da1943))

## [7.31.2](https://github.com/gravity-ui/chartkit/compare/v7.31.1...v7.31.2) (2025-12-26)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.28.1` -&gt; `1.28.2` ([#733](https://github.com/gravity-ui/chartkit/issues/733)) ([fcaa8ac](https://github.com/gravity-ui/chartkit/commit/fcaa8ac14395da02b384a6b5d37904bbfcd03790))

## [7.31.1](https://github.com/gravity-ui/chartkit/compare/v7.31.0...v7.31.1) (2025-12-25)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.28.0` -&gt; `1.28.1` ([#731](https://github.com/gravity-ui/chartkit/issues/731)) ([ed8205d](https://github.com/gravity-ui/chartkit/commit/ed8205d7bd66f10e0c511e9b3cbca97944a38f49))

## [7.31.0](https://github.com/gravity-ui/chartkit/compare/v7.30.1...v7.31.0) (2025-12-23)


### Features

* **deps:** Update `@gravity-ui/charts` `1.27.5` -&gt; `1.28.0` ([#729](https://github.com/gravity-ui/chartkit/issues/729)) ([2a85ab9](https://github.com/gravity-ui/chartkit/commit/2a85ab961a3782f244a1c4c43a99a3ed66b7a041))

## [7.30.1](https://github.com/gravity-ui/chartkit/compare/v7.30.0...v7.30.1) (2025-12-20)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.27.3` -&gt; `1.27.5` ([#727](https://github.com/gravity-ui/chartkit/issues/727)) ([b98a6ab](https://github.com/gravity-ui/chartkit/commit/b98a6ab12895024bb4cb8e255a0cad88cce8c2c1))

## [7.30.0](https://github.com/gravity-ui/chartkit/compare/v7.29.3...v7.30.0) (2025-12-18)


### Features

* add `ChartKitProps.validation` setting ([#725](https://github.com/gravity-ui/chartkit/issues/725)) ([7a96b89](https://github.com/gravity-ui/chartkit/commit/7a96b8991c41d8711c7b6aecaef3e5488145daee))

## [7.29.3](https://github.com/gravity-ui/chartkit/compare/v7.29.2...v7.29.3) (2025-12-17)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.27.2` -&gt; `1.27.3` ([#723](https://github.com/gravity-ui/chartkit/issues/723)) ([c4c1a22](https://github.com/gravity-ui/chartkit/commit/c4c1a22abe264d3015b15353f29dc9e6847a3acd))

## [7.29.2](https://github.com/gravity-ui/chartkit/compare/v7.29.1...v7.29.2) (2025-12-16)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.27.1` -&gt; `1.27.2` ([#721](https://github.com/gravity-ui/chartkit/issues/721)) ([4e6ae01](https://github.com/gravity-ui/chartkit/commit/4e6ae01a85b81af888ee1d2cd4aa5d1d367cc67f))

## [7.29.1](https://github.com/gravity-ui/chartkit/compare/v7.29.0...v7.29.1) (2025-12-16)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.27.0` -&gt; `1.27.1` ([#719](https://github.com/gravity-ui/chartkit/issues/719)) ([fe00a48](https://github.com/gravity-ui/chartkit/commit/fe00a485f2723b9152b01c46e5c71e6a81da701c))

## [7.29.0](https://github.com/gravity-ui/chartkit/compare/v7.28.0...v7.29.0) (2025-12-15)


### Features

* **deps:** Update `@gravity-ui/charts` `1.26.1` -&gt; `1.27.0` ([#717](https://github.com/gravity-ui/chartkit/issues/717)) ([8568db5](https://github.com/gravity-ui/chartkit/commit/8568db589a458de1b5d78c19ed344c93c0442e11))

## [7.28.0](https://github.com/gravity-ui/chartkit/compare/v7.27.1...v7.28.0) (2025-12-11)


### Features

* **deps:** Update `@gravity-ui/yagr` `4.10.0` -&gt; `4.11.0` ([#715](https://github.com/gravity-ui/chartkit/issues/715)) ([6b1bf8b](https://github.com/gravity-ui/chartkit/commit/6b1bf8b4fcd043bc16942354e88ad085278957bc))

## [7.27.1](https://github.com/gravity-ui/chartkit/compare/v7.27.0...v7.27.1) (2025-12-10)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.26.0` -&gt; `1.26.1` ([#713](https://github.com/gravity-ui/chartkit/issues/713)) ([c7c4572](https://github.com/gravity-ui/chartkit/commit/c7c4572e27e9caa169bf994b474b8f281915f453))

## [7.27.0](https://github.com/gravity-ui/chartkit/compare/v7.26.0...v7.27.0) (2025-12-09)


### Features

* **deps:** Update `@gravity-ui/charts` `1.25.0` -&gt; `1.26.0` ([#711](https://github.com/gravity-ui/chartkit/issues/711)) ([a9e9a0d](https://github.com/gravity-ui/chartkit/commit/a9e9a0d9c2917dcc98ec7af3759d2e94ac78c715))

## [7.26.0](https://github.com/gravity-ui/chartkit/compare/v7.25.0...v7.26.0) (2025-12-09)


### Features

* **deps:** Update `@gravity-ui/charts` `1.24.2` -&gt; `1.25.0` ([#709](https://github.com/gravity-ui/chartkit/issues/709)) ([c25877a](https://github.com/gravity-ui/chartkit/commit/c25877a95e218c8c3357c99ba5a3f7dcf10366c0))

## [7.25.0](https://github.com/gravity-ui/chartkit/compare/v7.24.2...v7.25.0) (2025-12-08)


### Features

* **deps:** Update `@gravity-ui/yagr` `4.8.5` -&gt; `4.10.0` ([#707](https://github.com/gravity-ui/chartkit/issues/707)) ([6d293fe](https://github.com/gravity-ui/chartkit/commit/6d293fe608afe8cffc82567e4d37e46a55647940))

## [7.24.2](https://github.com/gravity-ui/chartkit/compare/v7.24.1...v7.24.2) (2025-11-27)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.24.1` -&gt; `1.24.2` ([#704](https://github.com/gravity-ui/chartkit/issues/704)) ([67ab294](https://github.com/gravity-ui/chartkit/commit/67ab2940cffdb5d8f0b784374db3633d10f0f1f1))

## [7.24.1](https://github.com/gravity-ui/chartkit/compare/v7.24.0...v7.24.1) (2025-11-27)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.24.0` -&gt; `1.24.1` ([#702](https://github.com/gravity-ui/chartkit/issues/702)) ([30b5124](https://github.com/gravity-ui/chartkit/commit/30b5124a05838d83462a89c4d35850e668b7c586))

## [7.24.0](https://github.com/gravity-ui/chartkit/compare/v7.23.0...v7.24.0) (2025-11-25)


### Features

* **deps:** Update `@gravity-ui/charts` `1.23.0` -&gt; `1.24.0` ([#700](https://github.com/gravity-ui/chartkit/issues/700)) ([243dd3d](https://github.com/gravity-ui/chartkit/commit/243dd3d35f7456f90ed32b66524899bb54163068))

## [7.23.0](https://github.com/gravity-ui/chartkit/compare/v7.22.0...v7.23.0) (2025-11-17)


### Features

* **deps:** Update `@gravity-ui/charts` `1.22.0` -&gt; `1.23.0` ([#697](https://github.com/gravity-ui/chartkit/issues/697)) ([49c123b](https://github.com/gravity-ui/chartkit/commit/49c123bd2f253bdb7eca10f00129b5e3e173bd18))

## [7.22.0](https://github.com/gravity-ui/chartkit/compare/v7.21.0...v7.22.0) (2025-11-10)


### Features

* **deps:** Update `@gravity-ui/charts` `1.21.0` -&gt; `1.22.0` ([#695](https://github.com/gravity-ui/chartkit/issues/695)) ([e5c34e4](https://github.com/gravity-ui/chartkit/commit/e5c34e447d2c8de322d6118daf1afbbf0d9d687b))

## [7.21.0](https://github.com/gravity-ui/chartkit/compare/v7.20.0...v7.21.0) (2025-11-07)


### Features

* **deps:** Update `@gravity-ui/charts` `1.20.0` -&gt; `1.21.0` ([#694](https://github.com/gravity-ui/chartkit/issues/694)) ([dfc7bb0](https://github.com/gravity-ui/chartkit/commit/dfc7bb07ee3859aba7eb8ef527596cde2e7dccde))

## [7.20.0](https://github.com/gravity-ui/chartkit/compare/v7.19.0...v7.20.0) (2025-10-30)


### Features

* **deps:** Update `@gravity-ui/charts` `1.19.0` -&gt; `1.20.0` ([#686](https://github.com/gravity-ui/chartkit/issues/686)) ([b88bf71](https://github.com/gravity-ui/chartkit/commit/b88bf711e74daed8cc19b86eca897caa31baf89f))

## [7.19.0](https://github.com/gravity-ui/chartkit/compare/v7.18.2...v7.19.0) (2025-10-29)


### Features

* **deps:** Update `@gravity-ui/charts` `1.18.2` -&gt; `1.19.0` ([#684](https://github.com/gravity-ui/chartkit/issues/684)) ([2657857](https://github.com/gravity-ui/chartkit/commit/2657857827819ae51853c63a9ca9524a3841e82c))

## [7.18.2](https://github.com/gravity-ui/chartkit/compare/v7.18.1...v7.18.2) (2025-10-27)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.18.1` -&gt; `1.18.2` ([#682](https://github.com/gravity-ui/chartkit/issues/682)) ([3924f6a](https://github.com/gravity-ui/chartkit/commit/3924f6ae0eab595cd5cabe7f86e17571520a9880))

## [7.18.1](https://github.com/gravity-ui/chartkit/compare/v7.18.0...v7.18.1) (2025-10-27)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.18.0` -&gt; `1.18.1` ([#680](https://github.com/gravity-ui/chartkit/issues/680)) ([ff1a2b3](https://github.com/gravity-ui/chartkit/commit/ff1a2b3297b4d6f68b1a00b9e871a260dcacc10d))

## [7.18.0](https://github.com/gravity-ui/chartkit/compare/v7.17.0...v7.18.0) (2025-10-21)


### Features

* **deps:** Update `@gravity-ui/charts` `1.17.0` -&gt; `1.18.0` ([#678](https://github.com/gravity-ui/chartkit/issues/678)) ([dca101b](https://github.com/gravity-ui/chartkit/commit/dca101bebc1af35213047bd49ed284d17f78b551))

## [7.17.0](https://github.com/gravity-ui/chartkit/compare/v7.16.0...v7.17.0) (2025-10-17)


### Features

* **deps:** Update `@gravity-ui/charts` `1.16.0` -&gt; `1.17.0` ([#676](https://github.com/gravity-ui/chartkit/issues/676)) ([864e5db](https://github.com/gravity-ui/chartkit/commit/864e5db1fc2f83a8d243226849290cc88c12daec))

## [7.16.0](https://github.com/gravity-ui/chartkit/compare/v7.15.0...v7.16.0) (2025-10-16)


### Features

* **deps:** Update `@gravity-ui/charts` `1.15.0` -&gt; `1.16.0` ([#674](https://github.com/gravity-ui/chartkit/issues/674)) ([bb0e285](https://github.com/gravity-ui/chartkit/commit/bb0e28537dce3045ed77f339e7c4447d1e6c2e31))

## [7.15.0](https://github.com/gravity-ui/chartkit/compare/v7.14.0...v7.15.0) (2025-10-14)


### Features

* **deps:** Update `@gravity-ui/charts` `1.14.0` -&gt; `1.15.0` ([#671](https://github.com/gravity-ui/chartkit/issues/671)) ([0533659](https://github.com/gravity-ui/chartkit/commit/0533659427b297cd75e985f4c2970df9f96f069a))

## [7.14.0](https://github.com/gravity-ui/chartkit/compare/v7.13.1...v7.14.0) (2025-10-13)


### Features

* **deps:** Update `@gravity-ui/charts` `1.13.2` -&gt; `1.14.0` ([#669](https://github.com/gravity-ui/chartkit/issues/669)) ([e3cfc1f](https://github.com/gravity-ui/chartkit/commit/e3cfc1fee1642b1e78ed1e2e885a598f92461b6d))

## [7.13.1](https://github.com/gravity-ui/chartkit/compare/v7.13.0...v7.13.1) (2025-10-10)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.13.0` -&gt; `1.13.2` ([#667](https://github.com/gravity-ui/chartkit/issues/667)) ([10b64af](https://github.com/gravity-ui/chartkit/commit/10b64af9dc97a5194b7dc2fa8801f033a105cd57))

## [7.13.0](https://github.com/gravity-ui/chartkit/compare/v7.12.0...v7.13.0) (2025-10-09)


### Features

* **deps:** Update `@gravity-ui/charts` `1.12.0` -&gt; `1.13.0` ([#665](https://github.com/gravity-ui/chartkit/issues/665)) ([758aee2](https://github.com/gravity-ui/chartkit/commit/758aee23af91064b14aa86e6b9f1f105a6d29216))

## [7.12.0](https://github.com/gravity-ui/chartkit/compare/v7.11.4...v7.12.0) (2025-10-06)


### Features

* **deps:** Update `@gravity-ui/charts` `1.11.4` -&gt; `1.12.0` ([#663](https://github.com/gravity-ui/chartkit/issues/663)) ([f6bb684](https://github.com/gravity-ui/chartkit/commit/f6bb684dd8c18ccb6307f805e0c7d8bf6299aab6))

## [7.11.4](https://github.com/gravity-ui/chartkit/compare/v7.11.3...v7.11.4) (2025-10-02)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.11.3` -&gt; `1.11.4` ([#661](https://github.com/gravity-ui/chartkit/issues/661)) ([9243a73](https://github.com/gravity-ui/chartkit/commit/9243a739343cd4c6507531bfdacf0af3a36c012d))

## [7.11.3](https://github.com/gravity-ui/chartkit/compare/v7.11.2...v7.11.3) (2025-10-01)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.11.2` -&gt; `1.11.3` ([#659](https://github.com/gravity-ui/chartkit/issues/659)) ([2140c33](https://github.com/gravity-ui/chartkit/commit/2140c33fdd125bec1b65ae7ceacb2911061937be))

## [7.11.2](https://github.com/gravity-ui/chartkit/compare/v7.11.1...v7.11.2) (2025-09-29)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.11.1` -&gt; `1.11.2` ([#657](https://github.com/gravity-ui/chartkit/issues/657)) ([a30364f](https://github.com/gravity-ui/chartkit/commit/a30364f3e75bae0e700900711c3250080b87cab0))

## [7.11.1](https://github.com/gravity-ui/chartkit/compare/v7.11.0...v7.11.1) (2025-09-19)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.11.0` -&gt; `1.11.1` ([#655](https://github.com/gravity-ui/chartkit/issues/655)) ([c47c1e2](https://github.com/gravity-ui/chartkit/commit/c47c1e29bf47f8ac4db5c06921a52ce191bf0167))

## [7.11.0](https://github.com/gravity-ui/chartkit/compare/v7.10.2...v7.11.0) (2025-09-19)


### Features

* **deps:** Update `@gravity-ui/charts` `1.10.2` -&gt; `1.11.0` ([#653](https://github.com/gravity-ui/chartkit/issues/653)) ([a74545f](https://github.com/gravity-ui/chartkit/commit/a74545fa3b4dbd0f4ed3ddbaea905e514d40f4b8))

## [7.10.2](https://github.com/gravity-ui/chartkit/compare/v7.10.1...v7.10.2) (2025-09-19)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.10.1` -&gt; `1.10.2` ([#651](https://github.com/gravity-ui/chartkit/issues/651)) ([f6681ac](https://github.com/gravity-ui/chartkit/commit/f6681ace93309cd032b6cfd7d7dd724ad04da947))

## [7.10.1](https://github.com/gravity-ui/chartkit/compare/v7.10.0...v7.10.1) (2025-09-18)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.10.0` -&gt; `1.10.1` ([#649](https://github.com/gravity-ui/chartkit/issues/649)) ([6a1b752](https://github.com/gravity-ui/chartkit/commit/6a1b752a909a1cf8fa37c8d151b6caf6ec04a160))

## [7.10.0](https://github.com/gravity-ui/chartkit/compare/v7.9.1...v7.10.0) (2025-09-18)


### Features

* **deps:** Update `@gravity-ui/charts` `1.9.0` -&gt; `1.10.0` ([#647](https://github.com/gravity-ui/chartkit/issues/647)) ([c9ac494](https://github.com/gravity-ui/chartkit/commit/c9ac4948ab02e4fb46f8e4fee62a66dada48b8a9))

## [7.9.1](https://github.com/gravity-ui/chartkit/compare/v7.9.0...v7.9.1) (2025-09-09)


### Bug Fixes

* **deps:** Update `@gravity-ui/charts` `1.7.1` -&gt; `1.9.0` ([#645](https://github.com/gravity-ui/chartkit/issues/645)) ([6e1e3b6](https://github.com/gravity-ui/chartkit/commit/6e1e3b6e071546074076129f5a3cbafcede94ce6))
* **deps:** Update `@gravity-ui/charts` `1.9.0` -&gt; `1.9.0` ([6e1e3b6](https://github.com/gravity-ui/chartkit/commit/6e1e3b6e071546074076129f5a3cbafcede94ce6))

## [7.9.0](https://github.com/gravity-ui/chartkit/compare/v7.8.0...v7.9.0) (2025-09-08)


### Features

* **deps:** Update `@gravity-ui/charts` `1.8.0` -&gt; `1.9.0` ([#642](https://github.com/gravity-ui/chartkit/issues/642)) ([58d0f94](https://github.com/gravity-ui/chartkit/commit/58d0f942c77589712b9447769fe7bef15a71948f))

## [7.8.0](https://github.com/gravity-ui/chartkit/compare/v7.7.0...v7.8.0) (2025-09-01)


### Features

* **deps:** Update `@gravity-ui/charts` `1.7.1` -&gt; `1.8.0` ([#640](https://github.com/gravity-ui/chartkit/issues/640)) ([799a2ac](https://github.com/gravity-ui/chartkit/commit/799a2ace294e7a8030d886df8b373ee05e503102))

## [7.7.0](https://github.com/gravity-ui/chartkit/compare/v7.6.2...v7.7.0) (2025-08-27)


### Features

* update @gravity-ui/charts 1.6.2 -&gt; 1.7.1 ([#630](https://github.com/gravity-ui/chartkit/issues/630)) ([8380174](https://github.com/gravity-ui/chartkit/commit/8380174acf89cd0d99bdac7cd3db15a32b52f2f7))

## [7.6.2](https://github.com/gravity-ui/chartkit/compare/v7.6.1...v7.6.2) (2025-08-21)


### Bug Fixes

* update @gravity-ui/charts 1.6.1 -&gt; 1.6.2 ([#627](https://github.com/gravity-ui/chartkit/issues/627)) ([c3494e0](https://github.com/gravity-ui/chartkit/commit/c3494e0d45df72675a5b143335687ca42e1c8987))

## [7.6.1](https://github.com/gravity-ui/chartkit/compare/v7.6.0...v7.6.1) (2025-08-21)


### Bug Fixes

* update @gravity-ui/charts 1.6.0 -&gt; 1.6.1 ([#625](https://github.com/gravity-ui/chartkit/issues/625)) ([7448648](https://github.com/gravity-ui/chartkit/commit/7448648467090818a42aa21f87107156eb72aae1))

## [7.6.0](https://github.com/gravity-ui/chartkit/compare/v7.5.2...v7.6.0) (2025-08-20)


### Features

* update @gravity-ui/charts 1.5.1 -&gt; 1.6.0 ([#623](https://github.com/gravity-ui/chartkit/issues/623)) ([2dec3e4](https://github.com/gravity-ui/chartkit/commit/2dec3e472fb71b078c5b29cd8464c1606af5c158))

## [7.5.2](https://github.com/gravity-ui/chartkit/compare/v7.5.1...v7.5.2) (2025-08-15)


### Bug Fixes

* add a css variable for the background of the split pane ([#620](https://github.com/gravity-ui/chartkit/issues/620)) ([b825f6e](https://github.com/gravity-ui/chartkit/commit/b825f6e31159749083fec8f7b94faffaf995a9eb))

## [7.5.1](https://github.com/gravity-ui/chartkit/compare/v7.5.0...v7.5.1) (2025-08-15)


### Bug Fixes

* **GravityCharts plugin:** hide split pane resizer when tooltip is empty ([#617](https://github.com/gravity-ui/chartkit/issues/617)) ([d197e56](https://github.com/gravity-ui/chartkit/commit/d197e56514d7febe46740aa947aa42abda34a4d7))
* update @gravity-ui/charts to 1.5.1 ([#619](https://github.com/gravity-ui/chartkit/issues/619)) ([a90b486](https://github.com/gravity-ui/chartkit/commit/a90b48696fbbaa0667a7b7457ae2da114d9a5044))

## [7.5.0](https://github.com/gravity-ui/chartkit/compare/v7.4.0...v7.5.0) (2025-08-11)


### Features

* update charts to 1.5.0 ([#615](https://github.com/gravity-ui/chartkit/issues/615)) ([3716e68](https://github.com/gravity-ui/chartkit/commit/3716e6814cbdbaad384ae9b553c12faecf9e20e7))

## [7.4.0](https://github.com/gravity-ui/chartkit/compare/v7.3.2...v7.4.0) (2025-08-06)


### Features

* update @gravity-ui/charts to 1.4.0 ([#613](https://github.com/gravity-ui/chartkit/issues/613)) ([d4d00c6](https://github.com/gravity-ui/chartkit/commit/d4d00c612d4549c65eebbcbab9aba8e086a9fb4f))

## [7.3.2](https://github.com/gravity-ui/chartkit/compare/v7.3.1...v7.3.2) (2025-08-05)


### Bug Fixes

* update @gravity-ui/charts to 1.3.1 ([#611](https://github.com/gravity-ui/chartkit/issues/611)) ([e789250](https://github.com/gravity-ui/chartkit/commit/e78925064e96cb73c56161a6cc352eaa581b54a1))

## [7.3.1](https://github.com/gravity-ui/chartkit/compare/v7.3.0...v7.3.1) (2025-08-04)


### Bug Fixes

* split tooltip ([#609](https://github.com/gravity-ui/chartkit/issues/609)) ([7850d28](https://github.com/gravity-ui/chartkit/commit/7850d280c0c66f0be253a54d59291eaf1255a364))

## [7.3.0](https://github.com/gravity-ui/chartkit/compare/v7.2.0...v7.3.0) (2025-07-31)


### Features

* update @gravity-ui/charts to 1.3.0 ([#605](https://github.com/gravity-ui/chartkit/issues/605)) ([dc9bfac](https://github.com/gravity-ui/chartkit/commit/dc9bfac68056d08ccd9a20f39f36bbe481cea2cf))

## [7.2.0](https://github.com/gravity-ui/chartkit/compare/v7.1.0...v7.2.0) (2025-07-30)


### Features

* update @gravity-ui/charts to 1.2.0 ([#603](https://github.com/gravity-ui/chartkit/issues/603)) ([ddaf7f5](https://github.com/gravity-ui/chartkit/commit/ddaf7f5d063487b31c60401e1c28e613d1c543ec))


### Bug Fixes

* rerender on invalid data error ([#601](https://github.com/gravity-ui/chartkit/issues/601)) ([4389c6d](https://github.com/gravity-ui/chartkit/commit/4389c6d2f393f34624071693907fd68edd55ff71))

## [7.1.0](https://github.com/gravity-ui/chartkit/compare/v7.0.2...v7.1.0) (2025-07-24)


### Features

* **tooltip:** make background of hovered series more visible ([#597](https://github.com/gravity-ui/chartkit/issues/597)) ([6bb5281](https://github.com/gravity-ui/chartkit/commit/6bb52812688896b4be5f547eda1e901f3f23c4e7))
* update @gravity-ui/charts to 1.1.0 ([#598](https://github.com/gravity-ui/chartkit/issues/598)) ([b95907e](https://github.com/gravity-ui/chartkit/commit/b95907e2416e166ac39423aa3e52b74ec264d664))

## [7.0.2](https://github.com/gravity-ui/chartkit/compare/v7.0.1...v7.0.2) (2025-07-10)


### Bug Fixes

* yagr tooltip after state update ([#595](https://github.com/gravity-ui/chartkit/issues/595)) ([62be6c2](https://github.com/gravity-ui/chartkit/commit/62be6c2bedc885c4d2034e31e48969a8d9dad9ad))
* yagr tooltip after update ([62be6c2](https://github.com/gravity-ui/chartkit/commit/62be6c2bedc885c4d2034e31e48969a8d9dad9ad))

## [7.0.1](https://github.com/gravity-ui/chartkit/compare/v7.0.0...v7.0.1) (2025-05-29)


### Bug Fixes

* **GravityCharts plugin:** @gravity-ui/charts types reexport ([#593](https://github.com/gravity-ui/chartkit/issues/593)) ([6f9b971](https://github.com/gravity-ui/chartkit/commit/6f9b971e928a6b0776e56ba09ac6faa1c5ec953c))

## [7.0.0](https://github.com/gravity-ui/chartkit/compare/v6.1.2...v7.0.0) (2025-05-28)


### ⚠ BREAKING CHANGES

* rename `d3` plugin to `gravity-charts`
* rename `D3Plugin` to `GravityChartsPlugin`
* rename `D3WidgetData` to `GravityChartsWidgetData`


### Bug Fixes

* update @gravity-ui/charts version ([#587](https://github.com/gravity-ui/chartkit/issues/587)) ([d2900bb](https://github.com/gravity-ui/chartkit/commit/d2900bb5adaeeaf564d0c3e50380eeef1a4b2171))

## [6.1.2](https://github.com/gravity-ui/chartkit/compare/v6.1.1...v6.1.2) (2025-05-22)


### Bug Fixes

* fix scroll in SplitPane ([#583](https://github.com/gravity-ui/chartkit/issues/583)) ([e0c090a](https://github.com/gravity-ui/chartkit/commit/e0c090ae03ae490a8b21acea714aac0a21d1c8e9))
* **Gravity charts:** types export ([#588](https://github.com/gravity-ui/chartkit/issues/588)) ([eaf66d3](https://github.com/gravity-ui/chartkit/commit/eaf66d369e2fd4e58cc7c63f59cd7aa3efcaac19))

## [6.1.1](https://github.com/gravity-ui/chartkit/compare/v6.1.0...v6.1.1) (2025-04-09)


### Bug Fixes

* update @gravity-ui/charts to v0.8.0 ([#581](https://github.com/gravity-ui/chartkit/issues/581)) ([0a30ece](https://github.com/gravity-ui/chartkit/commit/0a30ece8c8d9f648acc7e6bf82f6788259ca5a1c))

## [6.1.0](https://github.com/gravity-ui/chartkit/compare/v6.0.1...v6.1.0) (2025-04-07)


### Features

* update @gravity-ui/yagr to v4.7.1 ([#579](https://github.com/gravity-ui/chartkit/issues/579)) ([b844be2](https://github.com/gravity-ui/chartkit/commit/b844be2bd06fcb94b548f5426ea8f3b7b5c2de3e))

## [6.0.1](https://github.com/gravity-ui/chartkit/compare/v6.0.0...v6.0.1) (2025-02-20)


### Bug Fixes

* fix @gravity-ui/charts version ([#563](https://github.com/gravity-ui/chartkit/issues/563)) ([cd3505a](https://github.com/gravity-ui/chartkit/commit/cd3505a42c963f08e02b9832e908487f259833be))

## [6.0.0](https://github.com/gravity-ui/chartkit/compare/v5.21.0...v6.0.0) (2025-02-19)


### ⚠ BREAKING CHANGES

* update to uikit 7 ([7f9d94c](https://github.com/gravity-ui/chartkit/commit/7f9d94cb458a5cb07b44d52ccd7fde758215e74d))
* remove depricated ChartkitWidgetData type ([0ee7f9c](https://github.com/gravity-ui/chartkit/commit/0ee7f9cbfb63bff5efc2806e93310d5a3af0f4af)), use types from [@gravity-ui/charts](https://github.com/gravity-ui/charts/blob/945137337fccfb5c2cf2b29f28bacaa6cfd1da57/src/types/index.ts#L1) instead

## [5.21.0](https://github.com/gravity-ui/chartkit/compare/v5.20.0...v5.21.0) (2025-02-06)


### Features

* added uplot bands ([#557](https://github.com/gravity-ui/chartkit/issues/557)) ([6449f7c](https://github.com/gravity-ui/chartkit/commit/6449f7c78593cf9db3109be14ff5247dbebf5293))

## [5.20.0](https://github.com/gravity-ui/chartkit/compare/v5.19.2...v5.20.0) (2025-01-30)


### Features

* **Yagr plugin:** update lib, use legendColorKey from yagr lib ([#554](https://github.com/gravity-ui/chartkit/issues/554)) ([99fcfb1](https://github.com/gravity-ui/chartkit/commit/99fcfb1a3a15d3dcce62f30c03aa1cd38146bcb5))

## [5.19.2](https://github.com/gravity-ui/chartkit/compare/v5.19.1...v5.19.2) (2025-01-10)


### Bug Fixes

* **Highcharts plugin:** fix inner var name TOOLTIP_ROW_NAME_CLASS_NANE -&gt; TOOLTIP_ROW_NAME_CLASS_NAME ([#553](https://github.com/gravity-ui/chartkit/issues/553)) ([1dfd792](https://github.com/gravity-ui/chartkit/commit/1dfd79246b54bc51e2b1406a88331d2ad22428d0))
* **Yagr plotline plugin:** update version to 4.4.0 ([b89fd2d](https://github.com/gravity-ui/chartkit/commit/b89fd2de785e14f9e85a5b06fc570327b727f514))
* **Yagr plugin:** update version to 4.4.0 ([#550](https://github.com/gravity-ui/chartkit/issues/550)) ([b89fd2d](https://github.com/gravity-ui/chartkit/commit/b89fd2de785e14f9e85a5b06fc570327b727f514))

## [5.19.1](https://github.com/gravity-ui/chartkit/compare/v5.19.0...v5.19.1) (2024-12-24)


### Bug Fixes

* **Highcharts plugin:** use unsafe option for tooltip cell renderer ([#545](https://github.com/gravity-ui/chartkit/issues/545)) ([4103eff](https://github.com/gravity-ui/chartkit/commit/4103eff042f1eb09fc3e415a13c9061603ce4e6b))

## [5.19.0](https://github.com/gravity-ui/chartkit/compare/v5.18.1...v5.19.0) (2024-12-05)


### Features

* **Gravity chart:** update @gravity-ui/charts to 0.5.0 ([#543](https://github.com/gravity-ui/chartkit/issues/543)) ([c293b57](https://github.com/gravity-ui/chartkit/commit/c293b575f5c52a22cd25b1969bdd77040f76f634))

## [5.18.1](https://github.com/gravity-ui/chartkit/compare/v5.18.0...v5.18.1) (2024-12-02)


### Bug Fixes

* **Gravity chart:** update @gravity-ui/charts to v0.4.1 ([#541](https://github.com/gravity-ui/chartkit/issues/541)) ([6b3287a](https://github.com/gravity-ui/chartkit/commit/6b3287a60dc0c1fc1b7e932f6a306c3d376ce636))

## [5.18.0](https://github.com/gravity-ui/chartkit/compare/v5.17.1...v5.18.0) (2024-11-20)


### Features

* **D3 plugin:** add `splitTooltip` property ([#539](https://github.com/gravity-ui/chartkit/issues/539)) ([d5f970a](https://github.com/gravity-ui/chartkit/commit/d5f970a77531400e1adb5d07e83805a26de22870))
* move d3 plugin to @gravity-ui/charts ([#537](https://github.com/gravity-ui/chartkit/issues/537)) ([4412abf](https://github.com/gravity-ui/chartkit/commit/4412abf6b057f466226f7122454aec1f456c8989))

## [5.17.1](https://github.com/gravity-ui/chartkit/compare/v5.17.0...v5.17.1) (2024-10-25)


### Bug Fixes

* **Highcharts plugin:** fix onRender invocation in case of splitted tooltip ([#533](https://github.com/gravity-ui/chartkit/issues/533)) ([e81492f](https://github.com/gravity-ui/chartkit/commit/e81492f3b53fdb57cc9435391fca11787eb5077b))

## [5.17.0](https://github.com/gravity-ui/chartkit/compare/v5.16.0...v5.17.0) (2024-10-21)


### Features

* **D3 plugin:** improve treemap labels ([#530](https://github.com/gravity-ui/chartkit/issues/530)) ([f4ce403](https://github.com/gravity-ui/chartkit/commit/f4ce4034820170cbbf1df7f6382e00ceee35524d))

## [5.16.0](https://github.com/gravity-ui/chartkit/compare/v5.15.0...v5.16.0) (2024-10-14)


### Features

* **D3 plugin:** add options for gradient legend ([#529](https://github.com/gravity-ui/chartkit/issues/529)) ([5fe8bb2](https://github.com/gravity-ui/chartkit/commit/5fe8bb220f18d13b425f82d98568e5c4bb87d1b9))
* **D3 plugin:** html labels for most of series ([#527](https://github.com/gravity-ui/chartkit/issues/527)) ([9bddfef](https://github.com/gravity-ui/chartkit/commit/9bddfefe23983fb9a336317ff73acd2c6fab9ab3))

## [5.15.0](https://github.com/gravity-ui/chartkit/compare/v5.14.1...v5.15.0) (2024-10-07)


### Features

* **D3 plugin:** add the option to use html to display labels ([#524](https://github.com/gravity-ui/chartkit/issues/524)) ([43dcd43](https://github.com/gravity-ui/chartkit/commit/43dcd4380b4dcab8dcdad672eefa58729e6203d5))


### Bug Fixes

* update yagr to v4.3.4 ([#526](https://github.com/gravity-ui/chartkit/issues/526)) ([d1fa756](https://github.com/gravity-ui/chartkit/commit/d1fa756619e311bfea0ff181b7a637b622a8cc92))

## [5.14.1](https://github.com/gravity-ui/chartkit/compare/v5.14.0...v5.14.1) (2024-09-27)


### Bug Fixes

* update yagr to v4.3.3 ([#522](https://github.com/gravity-ui/chartkit/issues/522)) ([263f0eb](https://github.com/gravity-ui/chartkit/commit/263f0ebb64fd5a225d18c6ccc7551107393ab6db))

## [5.14.0](https://github.com/gravity-ui/chartkit/compare/v5.13.0...v5.14.0) (2024-09-25)


### Features

* **Highcharts plugin:** set defaults for numeric letters ([#519](https://github.com/gravity-ui/chartkit/issues/519)) ([f9fbae6](https://github.com/gravity-ui/chartkit/commit/f9fbae6d097e2c6dd8ea195c47ab978565235a75))


### Bug Fixes

* **Highcharts plugin:** fix tooltip hiding ([#521](https://github.com/gravity-ui/chartkit/issues/521)) ([db66222](https://github.com/gravity-ui/chartkit/commit/db6622229db514eb93ceb504d9aa226ea3796259))

## [5.13.0](https://github.com/gravity-ui/chartkit/compare/v5.12.0...v5.13.0) (2024-09-19)


### Features

* yargs update ([a436a95](https://github.com/gravity-ui/chartkit/commit/a436a954f431a4f28ddf2147aea96e7e6ac7bffe))


### Bug Fixes

* update yarg to v4.3.2 ([#517](https://github.com/gravity-ui/chartkit/issues/517)) ([a436a95](https://github.com/gravity-ui/chartkit/commit/a436a954f431a4f28ddf2147aea96e7e6ac7bffe))

## [5.12.0](https://github.com/gravity-ui/chartkit/compare/v5.11.2...v5.12.0) (2024-09-17)


### Features

* **Highcharts plugin:** add preventDefaultForPointClick option ([#515](https://github.com/gravity-ui/chartkit/issues/515)) ([dfc7ea7](https://github.com/gravity-ui/chartkit/commit/dfc7ea78fa3633561b0586e1e03445980e11b71a))

## [5.11.2](https://github.com/gravity-ui/chartkit/compare/v5.11.1...v5.11.2) (2024-08-26)


### Bug Fixes

* **D3 plugin:** fix the detection of the closest point for line chart ([#512](https://github.com/gravity-ui/chartkit/issues/512)) ([b11fa31](https://github.com/gravity-ui/chartkit/commit/b11fa310b6e214e48893023de79da01b794ea07a))

## [5.11.1](https://github.com/gravity-ui/chartkit/compare/v5.11.0...v5.11.1) (2024-08-23)


### Bug Fixes

* **D3 plugin:** support chart.event.click for all visualizations ([#510](https://github.com/gravity-ui/chartkit/issues/510)) ([b521380](https://github.com/gravity-ui/chartkit/commit/b521380c2c8c3e2b59ec8cef4bc7b1e317700f6c))

## [5.11.0](https://github.com/gravity-ui/chartkit/compare/v5.10.2...v5.11.0) (2024-08-16)


### Features

* update yagr version to 4.3.1 ([#508](https://github.com/gravity-ui/chartkit/issues/508)) ([73bffed](https://github.com/gravity-ui/chartkit/commit/73bffed67ff0d9e1edf8a97c1897de7a1e426cd6))

## [5.10.2](https://github.com/gravity-ui/chartkit/compare/v5.10.1...v5.10.2) (2024-07-26)


### Bug Fixes

* **Highcharts plugin:** fix callManageTooltipConfig invocation ([#504](https://github.com/gravity-ui/chartkit/issues/504)) ([552156f](https://github.com/gravity-ui/chartkit/commit/552156f96f226049a47f99b318c11c5a1440b551))

## [5.10.1](https://github.com/gravity-ui/chartkit/compare/v5.10.0...v5.10.1) (2024-07-09)


### Bug Fixes

* **Highcharts plugin:** fix onRender trigger behaviour ([#502](https://github.com/gravity-ui/chartkit/issues/502)) ([f910063](https://github.com/gravity-ui/chartkit/commit/f910063dbe97bd0ec4a9e4dc292d3cabb63768c9))

## [5.10.0](https://github.com/gravity-ui/chartkit/compare/v5.9.0...v5.10.0) (2024-07-08)


### Features

* **D3  plugin:** multiline axis title ([#499](https://github.com/gravity-ui/chartkit/issues/499)) ([025701e](https://github.com/gravity-ui/chartkit/commit/025701e12bf4df7b88a35c9440bbd913cc9c8205))
* **D3 plugin:** axis title alignment ([#497](https://github.com/gravity-ui/chartkit/issues/497)) ([1bc167f](https://github.com/gravity-ui/chartkit/commit/1bc167fda52e702a2d46ef62db22322e5f0b0f9c))
* **Highcharts plugin:** add props paneSplitOrientation ([#501](https://github.com/gravity-ui/chartkit/issues/501)) ([9011e92](https://github.com/gravity-ui/chartkit/commit/9011e927a3779d0dfe8058a2801407826ae89557))

## [5.9.0](https://github.com/gravity-ui/chartkit/compare/v5.8.0...v5.9.0) (2024-06-28)


### Features

* **D3 plugin:** add logarithmic type for x and y axes ([#493](https://github.com/gravity-ui/chartkit/issues/493)) ([f633d91](https://github.com/gravity-ui/chartkit/commit/f633d9193a9b11500c8bd01bd7b05421a9f0809e))


### Bug Fixes

* **Highcharts plugin:** fix `getTooltip` in case of tooltip fixation ([#496](https://github.com/gravity-ui/chartkit/issues/496)) ([3c40fd9](https://github.com/gravity-ui/chartkit/commit/3c40fd9e205d44b0ba8f9261a6c2aa60024f7028))

## [5.8.0](https://github.com/gravity-ui/chartkit/compare/v5.7.0...v5.8.0) (2024-06-14)


### Features

* **D3 plugin:** split charts with same X axis ([#486](https://github.com/gravity-ui/chartkit/issues/486)) ([3904443](https://github.com/gravity-ui/chartkit/commit/39044433796e71bf02a348ae30f982afd2c537c9))


### Bug Fixes

* **D3 plugin:** fix some errors in bar-y series ([#492](https://github.com/gravity-ui/chartkit/issues/492)) ([39138b3](https://github.com/gravity-ui/chartkit/commit/39138b38e2aaa5b9f4c41b9530578d7bf4cb6cc1))

## [5.7.0](https://github.com/gravity-ui/chartkit/compare/v5.6.0...v5.7.0) (2024-05-23)


### Features

* **D3 plugin:** negative Y values for bar-x chart ([#483](https://github.com/gravity-ui/chartkit/issues/483)) ([7180e39](https://github.com/gravity-ui/chartkit/commit/7180e394c64ddcdbb09da7a39ce2f8d882d2880b))


### Bug Fixes

* **Highcharts plugin:** fix resetZoomButton alignment ([#485](https://github.com/gravity-ui/chartkit/issues/485)) ([109d5c0](https://github.com/gravity-ui/chartkit/commit/109d5c031bc839df35eaa212186ca147387a99f0))

## [5.6.0](https://github.com/gravity-ui/chartkit/compare/v5.5.0...v5.6.0) (2024-05-17)


### Features

* **D3 plugin:** add second Y axis support ([#480](https://github.com/gravity-ui/chartkit/issues/480)) ([7cadd8e](https://github.com/gravity-ui/chartkit/commit/7cadd8efec7a46665f55094651c7bdde3643a4d1))


### Bug Fixes

* **D3 plugin:** fix import in utils ([#482](https://github.com/gravity-ui/chartkit/issues/482)) ([8cb4624](https://github.com/gravity-ui/chartkit/commit/8cb4624ed17d68117295ab9105cf4f824e9e11a7))

## [5.5.0](https://github.com/gravity-ui/chartkit/compare/v5.4.0...v5.5.0) (2024-05-13)


### Features

* **D3 plugin:** basic waterfall chart ([#475](https://github.com/gravity-ui/chartkit/issues/475)) ([cff5a3a](https://github.com/gravity-ui/chartkit/commit/cff5a3a1bfc5cabf074ca1aa7f31f17a457f868f))


### Bug Fixes

* **Highcharts plugin:** return old value for pie.slicedOffset ([#478](https://github.com/gravity-ui/chartkit/issues/478)) ([d8b61d9](https://github.com/gravity-ui/chartkit/commit/d8b61d96ccc7eae25efdbb4c621a45283cebb9b8))

## [5.4.0](https://github.com/gravity-ui/chartkit/compare/v5.3.3...v5.4.0) (2024-05-07)


### Features

* **D3 plugin:** add multiple series hover support ([#471](https://github.com/gravity-ui/chartkit/issues/471)) ([781708a](https://github.com/gravity-ui/chartkit/commit/781708ae1b8ab03f4a7be3dfd882f4f0f1d1ddf1))


### Bug Fixes

* **Highcharts plugin:** remove default point shift+click event ([#473](https://github.com/gravity-ui/chartkit/issues/473)) ([6fd4dea](https://github.com/gravity-ui/chartkit/commit/6fd4dea725d4a8981231c0e3b62c51c86ac34451))

## [5.3.3](https://github.com/gravity-ui/chartkit/compare/v5.3.2...v5.3.3) (2024-04-15)


### Bug Fixes

* **Highcharts plugin:** Remove debounce to render the totals in a donut chart ([#469](https://github.com/gravity-ui/chartkit/issues/469)) ([4b808b8](https://github.com/gravity-ui/chartkit/commit/4b808b8be2555cc29575b8ce6193690ccda23abf))

## [5.3.2](https://github.com/gravity-ui/chartkit/compare/v5.3.1...v5.3.2) (2024-04-12)


### Bug Fixes

* **settings:** fix merge logic for plugins update in settings ([#465](https://github.com/gravity-ui/chartkit/issues/465)) ([0d99e79](https://github.com/gravity-ui/chartkit/commit/0d99e7930dbd7c0ffd942abfca4dc006e7a90f88))

## [5.3.1](https://github.com/gravity-ui/chartkit/compare/v5.3.0...v5.3.1) (2024-04-11)


### Bug Fixes

* **Highcharts plugin:** fix `getXAxisThresholdValue` helper ([#463](https://github.com/gravity-ui/chartkit/issues/463)) ([b5b112c](https://github.com/gravity-ui/chartkit/commit/b5b112c87bf676c88d2de1c48bfa00a95528a791))

## [5.3.0](https://github.com/gravity-ui/chartkit/compare/v5.2.2...v5.3.0) (2024-04-09)


### Features

* bumped yagr to 4.3.0 ([#461](https://github.com/gravity-ui/chartkit/issues/461)) ([3136912](https://github.com/gravity-ui/chartkit/commit/3136912b30ca6f012f165a83557e1be39568434b))

## [5.2.2](https://github.com/gravity-ui/chartkit/compare/v5.2.1...v5.2.2) (2024-03-26)


### Bug Fixes

* **Highcharts plugin:** add dateFormat option for drillDown handler ([#456](https://github.com/gravity-ui/chartkit/issues/456)) ([ff016f7](https://github.com/gravity-ui/chartkit/commit/ff016f799806545ec2bd17ae2678ea85e04d296c))

## [5.2.1](https://github.com/gravity-ui/chartkit/compare/v5.2.0...v5.2.1) (2024-03-15)


### Bug Fixes

* **D3 plugin:** fix chart reflow ([#452](https://github.com/gravity-ui/chartkit/issues/452)) ([601d603](https://github.com/gravity-ui/chartkit/commit/601d60364354268d4016fcea876c814e0bec3bd5))

## [5.2.0](https://github.com/gravity-ui/chartkit/compare/v5.1.0...v5.2.0) (2024-03-14)


### Features

* **D3 plugin:** add cursor option for series ([#441](https://github.com/gravity-ui/chartkit/issues/441)) ([32d4e6f](https://github.com/gravity-ui/chartkit/commit/32d4e6f8aa8c00f47d3ae33be6d45571a3429069))
* **D3 plugin:** add cursor option for series ([#444](https://github.com/gravity-ui/chartkit/issues/444)) ([32d4e6f](https://github.com/gravity-ui/chartkit/commit/32d4e6f8aa8c00f47d3ae33be6d45571a3429069))
* **Yagr plugin:** add `legendColorKey` property to series options ([#440](https://github.com/gravity-ui/chartkit/issues/440)) ([ae6a00f](https://github.com/gravity-ui/chartkit/commit/ae6a00f5751047c7509d8942de28a517d375e255))


### Bug Fixes

* add tslib to dependencies ([#446](https://github.com/gravity-ui/chartkit/issues/446)) ([5108bd5](https://github.com/gravity-ui/chartkit/commit/5108bd5b2deab8b36649797fe95bbba69304b37f))
* **D3 plugin:** fix click event handler ([#436](https://github.com/gravity-ui/chartkit/issues/436)) ([71801cf](https://github.com/gravity-ui/chartkit/commit/71801cf59b9a51191b310652062e6877d5bb06f3))
* **D3 plugin:** fix click event handler ([#443](https://github.com/gravity-ui/chartkit/issues/443)) ([71801cf](https://github.com/gravity-ui/chartkit/commit/71801cf59b9a51191b310652062e6877d5bb06f3))
* **d3:** fix click event handler ([71801cf](https://github.com/gravity-ui/chartkit/commit/71801cf59b9a51191b310652062e6877d5bb06f3))
* fix chart config with params methods for Highcharts with split pane ([#447](https://github.com/gravity-ui/chartkit/issues/447)) ([7a7b2da](https://github.com/gravity-ui/chartkit/commit/7a7b2dae08b4eb024a3e7f3b705db97ef4a536b2))
* move @gravity-ui/i18n to dependencies ([#450](https://github.com/gravity-ui/chartkit/issues/450)) ([8853135](https://github.com/gravity-ui/chartkit/commit/8853135a561061bb0d30a85b70a8c0dd43d5506a))

## [5.1.0](https://github.com/gravity-ui/chartkit/compare/v5.0.0...v5.1.0) (2024-02-20)


### Features

* **D3 plugin:** add chart click event ([#418](https://github.com/gravity-ui/chartkit/issues/418)) ([62a845b](https://github.com/gravity-ui/chartkit/commit/62a845b983b8eb8bb2af9af7fbb4963dc1cb4f98))
* **D3 plugin:** add opacity and marker setting to shape ([#425](https://github.com/gravity-ui/chartkit/issues/425)) ([40a741e](https://github.com/gravity-ui/chartkit/commit/40a741e52bdc5fb1ff2a3e5a04739992c99e7f4b))

## [5.0.0](https://github.com/gravity-ui/chartkit/compare/v4.20.1...v5.0.0) (2024-02-13)


### ⚠ BREAKING CHANGES

* move to uikit 6 ([#419](https://github.com/gravity-ui/chartkit/issues/419))

## [4.20.1](https://github.com/gravity-ui/chartkit/compare/v4.20.0...v4.20.1) (2024-02-09)


### Bug Fixes

* update .prettierignore ([ddce044](https://github.com/gravity-ui/chartkit/commit/ddce0448fcba081c8f3df4c22dcf3b184c923c40))

## [4.20.0](https://github.com/gravity-ui/chartkit/compare/v4.19.1...v4.20.0) (2024-02-08)


### Features

* **D3 plugin:** add treemap chart ([#408](https://github.com/gravity-ui/chartkit/issues/408)) ([7b55f2f](https://github.com/gravity-ui/chartkit/commit/7b55f2f496fccca099a2bb24a9cf74129f91875a))


### Bug Fixes

* **Yagr plugin:** fix alignment with timezone ([#413](https://github.com/gravity-ui/chartkit/issues/413)) ([e278db5](https://github.com/gravity-ui/chartkit/commit/e278db5e56dd2153e58cf63897869b5c512354cc))

## [4.19.1](https://github.com/gravity-ui/chartkit/compare/v4.19.0...v4.19.1) (2024-02-07)


### Bug Fixes

* **Yagr plugin:** add aligner for uplot date ([#410](https://github.com/gravity-ui/chartkit/issues/410)) ([7774575](https://github.com/gravity-ui/chartkit/commit/777457559ca9b35cf5a9b64fc844d395cdf9a109))

## [4.19.0](https://github.com/gravity-ui/chartkit/compare/v4.18.2...v4.19.0) (2024-02-02)


### Features

* **yagr:** add timezone support for tooltip header and x axis labels ([#405](https://github.com/gravity-ui/chartkit/issues/405)) ([ab74dc2](https://github.com/gravity-ui/chartkit/commit/ab74dc2dfbdc10252bdecc97f9d49b9049a5b8d5))

## [4.18.2](https://github.com/gravity-ui/chartkit/compare/v4.18.1...v4.18.2) (2024-01-31)


### Bug Fixes

* fix lodash imports ([#403](https://github.com/gravity-ui/chartkit/issues/403)) ([27158cb](https://github.com/gravity-ui/chartkit/commit/27158cb05e8f68239811b5fcb1eff4e2ee0762b3))

## [4.18.1](https://github.com/gravity-ui/chartkit/compare/v4.18.0...v4.18.1) (2024-01-30)


### Bug Fixes

* bump yagr to 4.2.3 ([#401](https://github.com/gravity-ui/chartkit/issues/401)) ([3ecdd7d](https://github.com/gravity-ui/chartkit/commit/3ecdd7d5d6a123d94d53ab6148c905ad24004987))

## [4.18.0](https://github.com/gravity-ui/chartkit/compare/v4.17.0...v4.18.0) (2024-01-26)


### Features

* **D3 plugin:** add halo to scatter hover series ([#394](https://github.com/gravity-ui/chartkit/issues/394)) ([af2ac7c](https://github.com/gravity-ui/chartkit/commit/af2ac7c6ec3e104ac060b342a9f8ebb88e3e646c))
* **D3 plugin:** Stacked percentage charts (bar-x, bar-y, area) ([#391](https://github.com/gravity-ui/chartkit/issues/391)) ([590f342](https://github.com/gravity-ui/chartkit/commit/590f342f01ec1fcc9b1dadf99942712b657526b3))
* **d3:** Add text for center in donut charts ([#389](https://github.com/gravity-ui/chartkit/issues/389)) ([da86362](https://github.com/gravity-ui/chartkit/commit/da86362a1248606a483c82d77e00906fba8130dc))


### Bug Fixes

* bumped yagr to 4.2.1 (fixing .setSeries updates) ([#395](https://github.com/gravity-ui/chartkit/issues/395)) ([ada09ed](https://github.com/gravity-ui/chartkit/commit/ada09ed17414b95aada4eb6d148b9df462430c1c))
* **D3 plugin:** When updating data to empty, an unhandled error is thrown ([#396](https://github.com/gravity-ui/chartkit/issues/396)) ([290d2cd](https://github.com/gravity-ui/chartkit/commit/290d2cd2f0ce8e70e89cca17daae8c123c41970e))

## [4.17.0](https://github.com/gravity-ui/chartkit/compare/v4.16.0...v4.17.0) (2024-01-18)


### Features

* bump yagr 4.2.0 ([#387](https://github.com/gravity-ui/chartkit/issues/387)) ([a4acaa9](https://github.com/gravity-ui/chartkit/commit/a4acaa9f822ff52a6430170142b13ca9101153f5))

## [4.16.0](https://github.com/gravity-ui/chartkit/compare/v4.15.0...v4.16.0) (2024-01-17)


### Features

* bump yagr 4.1.1 ([#384](https://github.com/gravity-ui/chartkit/issues/384)) ([c1e1a75](https://github.com/gravity-ui/chartkit/commit/c1e1a754853af307ef579e68b9223a7f66b40962))


### Bug Fixes

* fix docs CI ([#382](https://github.com/gravity-ui/chartkit/issues/382)) ([dc20a5e](https://github.com/gravity-ui/chartkit/commit/dc20a5ec9df2084e5574cde92d1f2166b693692e))

## [4.15.0](https://github.com/gravity-ui/chartkit/compare/v4.14.0...v4.15.0) (2024-01-09)


### Features

* **D3 plugin:** add halo to pie series ([#371](https://github.com/gravity-ui/chartkit/issues/371)) ([5a8dab7](https://github.com/gravity-ui/chartkit/commit/5a8dab749abc0414ade857ce9dfcaa76a4d208ed))


### Bug Fixes

* **Highcharts plugin:** the bars are displayed outside the chart ([#379](https://github.com/gravity-ui/chartkit/issues/379)) ([21e2aff](https://github.com/gravity-ui/chartkit/commit/21e2aff47f81f4b4b5ac1a32c68c85b6efdeac23))

## [4.14.0](https://github.com/gravity-ui/chartkit/compare/v4.13.0...v4.14.0) (2023-12-26)


### Features

* bump yagr 4.1.0 ([#369](https://github.com/gravity-ui/chartkit/issues/369)) ([6def97b](https://github.com/gravity-ui/chartkit/commit/6def97b1f743c7378ca4ff754349c80c61c48e14))
* **D3 plugin:** add basic data validation ([#366](https://github.com/gravity-ui/chartkit/issues/366)) ([75186b5](https://github.com/gravity-ui/chartkit/commit/75186b576da0f21054cf94d5f87f2ca5d4a3b4db))
* **D3 plugin:** basic area chart ([#363](https://github.com/gravity-ui/chartkit/issues/363)) ([9762964](https://github.com/gravity-ui/chartkit/commit/9762964c6de442f8c531b8fc0340a6cfd933dcf9))
* **D3 plugin:** disable inactive styles by default ([#367](https://github.com/gravity-ui/chartkit/issues/367)) ([ee0ada1](https://github.com/gravity-ui/chartkit/commit/ee0ada1a310f4761c4cde37a304c033f66011bb0))

## [4.13.0](https://github.com/gravity-ui/chartkit/compare/v4.12.0...v4.13.0) (2023-12-11)


### Features

* **D3 plugin:** marker for line charts ([#361](https://github.com/gravity-ui/chartkit/issues/361)) ([721a12b](https://github.com/gravity-ui/chartkit/commit/721a12b339d9d98c18804bb826dc3884a87aad53))


### Bug Fixes

* bump yagr 4.0.3 ([#364](https://github.com/gravity-ui/chartkit/issues/364)) ([50cc7f8](https://github.com/gravity-ui/chartkit/commit/50cc7f8186addf73709aaf8306adc6cbcdae3754))
* bump yagr to 4.0.3 ([50cc7f8](https://github.com/gravity-ui/chartkit/commit/50cc7f8186addf73709aaf8306adc6cbcdae3754))

## [4.12.0](https://github.com/gravity-ui/chartkit/compare/v4.11.0...v4.12.0) (2023-12-04)


### Features

* **D3 plugin:** line chart legend symbol ([#358](https://github.com/gravity-ui/chartkit/issues/358)) ([334f5a2](https://github.com/gravity-ui/chartkit/commit/334f5a295b050aabb8733aebfee404d671dc3987))


### Bug Fixes

* updated yagr to 4.0.1 to fix plotlines update ([#360](https://github.com/gravity-ui/chartkit/issues/360)) ([25123ae](https://github.com/gravity-ui/chartkit/commit/25123aea9c9038f42e9bc824e321b8f9555f7d39))

## [4.11.0](https://github.com/gravity-ui/chartkit/compare/v4.10.1...v4.11.0) (2023-11-28)


### Features

* bump major yagr ([#353](https://github.com/gravity-ui/chartkit/issues/353)) ([0e80011](https://github.com/gravity-ui/chartkit/commit/0e800117c3b80453e7c12ac8b5293000bd4a8d64))


### Bug Fixes

* **D3:** pie diagram labels are overlapped ([#352](https://github.com/gravity-ui/chartkit/issues/352)) ([87460eb](https://github.com/gravity-ui/chartkit/commit/87460eb7a8d37954abd44479f60e4d450fab0711))
* **Highcharts plugin:** fix console error on first render with split-pane ([#355](https://github.com/gravity-ui/chartkit/issues/355)) ([bc2c1f1](https://github.com/gravity-ui/chartkit/commit/bc2c1f17b89a14fc26a44a3b2d5e874ba7dc356a))

## [4.10.1](https://github.com/gravity-ui/chartkit/compare/v4.10.0...v4.10.1) (2023-11-22)


### Bug Fixes

* bump yagr to 3.11.4 ([#350](https://github.com/gravity-ui/chartkit/issues/350)) ([23645ad](https://github.com/gravity-ui/chartkit/commit/23645adec453bbe1d359994de18fdf661fe4c72a))

## [4.10.0](https://github.com/gravity-ui/chartkit/compare/v4.9.3...v4.10.0) (2023-11-21)


### Features

* **D3 plugin:** add allowOverlap dataLabels option ([#347](https://github.com/gravity-ui/chartkit/issues/347)) ([760e5d0](https://github.com/gravity-ui/chartkit/commit/760e5d09fc4f29a15549cb5ddcdae80a68ea96bc))


### Bug Fixes

* bumped yagr to 3.11.3 ([#348](https://github.com/gravity-ui/chartkit/issues/348)) ([1687bc8](https://github.com/gravity-ui/chartkit/commit/1687bc8ab56ef2712c7440967ed5a9093f526052))

## [4.9.3](https://github.com/gravity-ui/chartkit/compare/v4.9.2...v4.9.3) (2023-11-17)


### Bug Fixes

* bumped yagr to 3.11.2 (fixed [#344](https://github.com/gravity-ui/chartkit/issues/344)) ([#345](https://github.com/gravity-ui/chartkit/issues/345)) ([c5c1c93](https://github.com/gravity-ui/chartkit/commit/c5c1c930163be0d77bd7f5492ec9be775201bf99))

## [4.9.2](https://github.com/gravity-ui/chartkit/compare/v4.9.1...v4.9.2) (2023-11-14)


### Bug Fixes

* **Highcharts plugin:** fix area trigger overlapping ([#342](https://github.com/gravity-ui/chartkit/issues/342)) ([cc35147](https://github.com/gravity-ui/chartkit/commit/cc35147078b00ae50eda3fdc7d34c696692108fc))

## [4.9.1](https://github.com/gravity-ui/chartkit/compare/v4.9.0...v4.9.1) (2023-11-13)


### Bug Fixes

* allow to hide plugin loader by passing null by renderPluginLoader ([#340](https://github.com/gravity-ui/chartkit/issues/340)) ([f7ca281](https://github.com/gravity-ui/chartkit/commit/f7ca2818a4aaa500bd7237ef05f0e2889268549e))

## [4.9.0](https://github.com/gravity-ui/chartkit/compare/v4.8.0...v4.9.0) (2023-11-08)


### Features

* bump yagr to 3.11.1 ([#339](https://github.com/gravity-ui/chartkit/issues/339)) ([72a7c6c](https://github.com/gravity-ui/chartkit/commit/72a7c6c9b5f35fe3f7ec9c941d0c934dd66fa0fa))
* **D3 plugin:** add base bar-y chart ([#336](https://github.com/gravity-ui/chartkit/issues/336)) ([4d4264a](https://github.com/gravity-ui/chartkit/commit/4d4264a3437e4bb7fcda4865e63aac521d609043))
* **D3 plugin:** add chartPerfomance data to onRender callback ([#338](https://github.com/gravity-ui/chartkit/issues/338)) ([d7464df](https://github.com/gravity-ui/chartkit/commit/d7464df55aa329afadc3690fc027df961a07287c))
* **d3 plugin:** basic line chart ([#327](https://github.com/gravity-ui/chartkit/issues/327)) ([8ad2f09](https://github.com/gravity-ui/chartkit/commit/8ad2f09d9212abcf496efca17190cf11bb84e932))


### Bug Fixes

* bump yagr to 3.11.1 ([72a7c6c](https://github.com/gravity-ui/chartkit/commit/72a7c6c9b5f35fe3f7ec9c941d0c934dd66fa0fa))

## [4.8.0](https://github.com/gravity-ui/chartkit/compare/v4.7.3...v4.8.0) (2023-10-24)


### Features

* update yagr to 3.11.0 ([#326](https://github.com/gravity-ui/chartkit/issues/326)) ([78c792e](https://github.com/gravity-ui/chartkit/commit/78c792e44a70a09a282ac1ecf83bb99ed553109a))

## [4.7.3](https://github.com/gravity-ui/chartkit/compare/v4.7.2...v4.7.3) (2023-10-13)


### Bug Fixes

* **Highcharts plugin:** fix pointFormat in packedbubble tooltip ([#324](https://github.com/gravity-ui/chartkit/issues/324)) ([c24147a](https://github.com/gravity-ui/chartkit/commit/c24147a9907ce963e433330f52cbb998c960d308))

## [4.7.2](https://github.com/gravity-ui/chartkit/compare/v4.7.1...v4.7.2) (2023-10-06)


### Bug Fixes

* **Highcharts plugin:** fix tooltip in packedbubble charts ([#322](https://github.com/gravity-ui/chartkit/issues/322)) ([c4d3e91](https://github.com/gravity-ui/chartkit/commit/c4d3e91c2e42b9f257b4d44cef3715c23c41efbe))

## [4.7.1](https://github.com/gravity-ui/chartkit/compare/v4.7.0...v4.7.1) (2023-10-05)


### Bug Fixes

* bump yagr to 3.10.3 ([#320](https://github.com/gravity-ui/chartkit/issues/320)) ([a92ea10](https://github.com/gravity-ui/chartkit/commit/a92ea10df80b45b3c6992ddaea37bf2a3fdb31b8))

## [4.7.0](https://github.com/gravity-ui/chartkit/compare/v4.6.1...v4.7.0) (2023-09-29)


### Features

* **D3 plugin:** axis labels rotation(X axis) ([#309](https://github.com/gravity-ui/chartkit/issues/309)) ([04eb226](https://github.com/gravity-ui/chartkit/commit/04eb226203af21f86d38819203cabaf95ee57354))
* **D3 plugin:** move tooltip management to d3 events ([#300](https://github.com/gravity-ui/chartkit/issues/300)) ([a1a76f8](https://github.com/gravity-ui/chartkit/commit/a1a76f8dd5014e13e61a13821c01ce8a852b89b7))
* **D3 plugin:** rotation and maxWidth options for Y axis labels ([#318](https://github.com/gravity-ui/chartkit/issues/318)) ([141505c](https://github.com/gravity-ui/chartkit/commit/141505c69e93c52f3da1af7fadd9ef00e72e1eca))
* update yagr to 3.10.0 ([#319](https://github.com/gravity-ui/chartkit/issues/319)) ([f3b0249](https://github.com/gravity-ui/chartkit/commit/f3b02499d75c5c23f24db59b43415d8666319e0f))

## [4.6.1](https://github.com/gravity-ui/chartkit/compare/v4.6.0...v4.6.1) (2023-09-20)


### Bug Fixes

* **D3 plugin:** bar-x min column width ([#294](https://github.com/gravity-ui/chartkit/issues/294)) ([05ea715](https://github.com/gravity-ui/chartkit/commit/05ea7151e5ca0b334f914b663c1d1f51d41c66ef))
* **D3 plugin:** fix onRender callback ([#297](https://github.com/gravity-ui/chartkit/issues/297)) ([daefbfd](https://github.com/gravity-ui/chartkit/commit/daefbfd2557ae728fe44fe117bcbe3a87e235712))

## [4.6.0](https://github.com/gravity-ui/chartkit/compare/v4.5.0...v4.6.0) (2023-09-19)


### Features

* **D3 plugin:** add paginated legend ([#289](https://github.com/gravity-ui/chartkit/issues/289)) ([0846585](https://github.com/gravity-ui/chartkit/commit/08465850d3d512267aeda17d622c59103d35968e))
* **D3 plugin:** auto rotate overlapping labels ([#293](https://github.com/gravity-ui/chartkit/issues/293)) ([25ddd06](https://github.com/gravity-ui/chartkit/commit/25ddd06598872e977954a317ce920001f88033d0))


### Bug Fixes

* **D3 plugin:** default datetime axis labels formatter ([#292](https://github.com/gravity-ui/chartkit/issues/292)) ([ed1289e](https://github.com/gravity-ui/chartkit/commit/ed1289eea359a94732d5665181266af5e4b226aa))
* **D3 plugin:** use units for number label formatter ([#290](https://github.com/gravity-ui/chartkit/issues/290)) ([70c36df](https://github.com/gravity-ui/chartkit/commit/70c36dfec058782e26b84c72017cc80c3a6e3066))

## [4.5.0](https://github.com/gravity-ui/chartkit/compare/v4.4.1...v4.5.0) (2023-09-12)


### Features

* updated yagr to 3.8.0 ([#288](https://github.com/gravity-ui/chartkit/issues/288)) ([6d851ca](https://github.com/gravity-ui/chartkit/commit/6d851ca7832362e8efbd34e6ba3745d87aceeead))


### Bug Fixes

* **D3 plugin:** fix right chart margin ([#286](https://github.com/gravity-ui/chartkit/issues/286)) ([7d81921](https://github.com/gravity-ui/chartkit/commit/7d81921073682357b622fcadf8c5cb8a667d95ba))

## [4.4.1](https://github.com/gravity-ui/chartkit/compare/v4.4.0...v4.4.1) (2023-09-11)


### Bug Fixes

* **D3 plugin:** fix AxisX render performance ([#285](https://github.com/gravity-ui/chartkit/issues/285)) ([0f31885](https://github.com/gravity-ui/chartkit/commit/0f3188561d88dee70e2fbc7a2a269215a7dff8a6))
* **D3 plugin:** fix getDataCategoryValue performance ([#283](https://github.com/gravity-ui/chartkit/issues/283)) ([2f52c61](https://github.com/gravity-ui/chartkit/commit/2f52c619917cd207ccf99fc300790f7a6f420638))

## [4.4.0](https://github.com/gravity-ui/chartkit/compare/v4.3.0...v4.4.0) (2023-09-07)


### Features

* **D3 plugin:** add bar-x sorting setting ([#282](https://github.com/gravity-ui/chartkit/issues/282)) ([446b374](https://github.com/gravity-ui/chartkit/commit/446b37405cc34f2a7b8e69b773f3d148678f3a56))
* **D3 plugin:** bar-x series options ([#280](https://github.com/gravity-ui/chartkit/issues/280)) ([637a64e](https://github.com/gravity-ui/chartkit/commit/637a64eaba65923d0457770107d76ce70bccc959))

## [4.3.0](https://github.com/gravity-ui/chartkit/compare/v4.2.0...v4.3.0) (2023-09-06)


### Features

* **D3 plugin:** add `axis.lineColor` property & add default for users tooltip renderer ([#277](https://github.com/gravity-ui/chartkit/issues/277)) ([be22ea4](https://github.com/gravity-ui/chartkit/commit/be22ea4bc348c9215dc2003c491eb7e61d76d06f))

## [4.2.0](https://github.com/gravity-ui/chartkit/compare/v4.1.0...v4.2.0) (2023-09-06)


### Features

* **D3 plugin:** grouped bar-x series ([#272](https://github.com/gravity-ui/chartkit/issues/272)) ([1751c88](https://github.com/gravity-ui/chartkit/commit/1751c882d29f5abe638587dfe8d36d2f65b18954))
* **D3 plugin:** improve categories using ([#273](https://github.com/gravity-ui/chartkit/issues/273)) ([eabf291](https://github.com/gravity-ui/chartkit/commit/eabf291ef269ebdfff1db1a1a60eed06d42c34a6))

## [4.1.0](https://github.com/gravity-ui/chartkit/compare/v4.0.0...v4.1.0) (2023-09-06)


### Features

* **D3 plugin:** add color property to scatter and bar data ([#265](https://github.com/gravity-ui/chartkit/issues/265)) ([3bad0cf](https://github.com/gravity-ui/chartkit/commit/3bad0cfa571cdb56bf3b5eef73351ed3b6ceae62))
* update yagr to 3.7.13 ([#274](https://github.com/gravity-ui/chartkit/issues/274)) ([7b2bb4d](https://github.com/gravity-ui/chartkit/commit/7b2bb4d0b56495feafcef8d63a32adeb3cf3372d))


### Bug Fixes

* **D3 plugin:** fix chart.margin calculation ([#270](https://github.com/gravity-ui/chartkit/issues/270)) ([cc44cd0](https://github.com/gravity-ui/chartkit/commit/cc44cd0a9cead0a012ccc40d32bb2ca5b2e32105))
* **D3 plugin:** fix resizing of several charts ([#266](https://github.com/gravity-ui/chartkit/issues/266)) ([380204e](https://github.com/gravity-ui/chartkit/commit/380204e7c1405869c8aae2c84965811ea8c5c5fb))


## [4.0.0](https://github.com/gravity-ui/chartkit/compare/v3.7.0...v4.0.0) (2023-08-31)


### ⚠ BREAKING CHANGES

* Highcharts dependency removed from peer dependencies section ([#261](https://github.com/gravity-ui/chartkit/issues/261)). If you want to use chartkit Highcharts plugin you should comply with [Highcharts license](https://github.com/highcharts/highcharts/blob/master/license.txt) and consume Highcharts library via npm package or cdn. Note: plugin uses the Highcharts version 8.2.2.
* Initializing of Highcharts modules  removed. The following is a list of modules that were previously initialized in the chartkit code: `highcharts-more`, `stock`, `solid-gauge`, `funnel`, `histogram-bellcurve`, `sankey`, `heatmap`, `treemap`, `variwide`, `streamgraph`, `drilldown`, `parallel-coordinates`, `pattern-fill`, `wordcloud`, `xrange`, `networkgraph`, `timeline`, `bullet`, `annotations`, `series-label`, `indicators`, `ema`, `venn`. [Here](https://github.com/highcharts/highcharts/tree/master/ts/masters) you can observe all the additions, modules and indicators. If you use some of them, you need to initialize it in your application. For example, you need to use `highcharts-more`, `treemap` module and `ema` indicator. The following code will add this functionality:
```js
import Highcharts from 'highcharts';
import highchartsMore from 'highcharts/highcharts-more';
import treemap from 'highcharts/modules/treemap';
import ema from 'highcharts/indicators/ema';

highchartsMore(Highcharts);
treemap(Highcharts);
ema(Highcharts);
```
* File `src/plugins/index.ts` removed. We have completely separated the plugins code to eliminate the possibility of unnecessary code getting into the bundle of an application that uses Chartkit. Instead, separate entry points have been added for each plugin. For example, you can use this code to import the `Yagr plugin` and its types:
```js
import {YagrPlugin} from '@gravity-ui/chartkit/yagr';
import type {YagrWidgetData} from '@gravity-ui/chartkit/yagr';
```

## [3.7.0](https://github.com/gravity-ui/chartkit/compare/v3.6.0...v3.7.0) (2023-08-31)


### Features

* **D3 plugin:** bar-x dataLabels option ([#260](https://github.com/gravity-ui/chartkit/issues/260)) ([4444f72](https://github.com/gravity-ui/chartkit/commit/4444f72530b23d8999b61e39bcb89d373dfde6e9))
* **D3 plugin:** bar-x stacking option ([#255](https://github.com/gravity-ui/chartkit/issues/255)) ([2b9f47d](https://github.com/gravity-ui/chartkit/commit/2b9f47ddbc98d9a50d95c18637b69f3a97991b0d))

## [3.6.0](https://github.com/gravity-ui/chartkit/compare/v3.5.0...v3.6.0) (2023-08-28)


### Features

* **D3 plugin:** add basic pie chart ([#252](https://github.com/gravity-ui/chartkit/issues/252)) ([71d3139](https://github.com/gravity-ui/chartkit/commit/71d31399a5c0a1a23ddfe2c98c0381ddc44f04e4))
* **D3 plugin:** add legend options ([#243](https://github.com/gravity-ui/chartkit/issues/243)) ([8844b57](https://github.com/gravity-ui/chartkit/commit/8844b57d953c95203a69877e67fedcd74ba9b272))

## [3.5.0](https://github.com/gravity-ui/chartkit/compare/v3.4.3...v3.5.0) (2023-08-24)


### Features

* **D3 plugin:** add basic pie chart ([#244](https://github.com/gravity-ui/chartkit/issues/244)) ([c0559cd](https://github.com/gravity-ui/chartkit/commit/c0559cdf323b41747b9e7dcf1c5d05a9e8c677b1))


### Bug Fixes

* **D3 plugin:** fix tooltip position ([#240](https://github.com/gravity-ui/chartkit/issues/240)) ([d07764b](https://github.com/gravity-ui/chartkit/commit/d07764b0c9659d09f6a235be0c57df6bf4318dd6))

## [3.4.3](https://github.com/gravity-ui/chartkit/compare/v3.4.2...v3.4.3) (2023-08-24)


### Bug Fixes

* bump yagr to 3.7.10 ([#247](https://github.com/gravity-ui/chartkit/issues/247)) ([90f33f6](https://github.com/gravity-ui/chartkit/commit/90f33f6e4e12d7b247be90d7930ef5b129a3cf6f))

## [3.4.2](https://github.com/gravity-ui/chartkit/compare/v3.4.1...v3.4.2) (2023-08-19)


### Bug Fixes

* remove sideEffects cause of it brokes styles ([#237](https://github.com/gravity-ui/chartkit/issues/237)) ([d76d2a9](https://github.com/gravity-ui/chartkit/commit/d76d2a9b4ca6302a6a406b5e16ecede0a3852ac3))

## [3.4.1](https://github.com/gravity-ui/chartkit/compare/v3.4.0...v3.4.1) (2023-08-18)


### Bug Fixes

* bumped yagr to 3.7.9 ([#235](https://github.com/gravity-ui/chartkit/issues/235)) ([5940ae1](https://github.com/gravity-ui/chartkit/commit/5940ae152a22a2be9743c4b5e122fcd36e9aa836))

## [3.4.0](https://github.com/gravity-ui/chartkit/compare/v3.3.0...v3.4.0) (2023-08-18)


### Features

* add `sideEffects` ([#227](https://github.com/gravity-ui/chartkit/issues/227)) ([1624ebc](https://github.com/gravity-ui/chartkit/commit/1624ebc8d835f2e77089a7212dc805b24aa43af7))


### Bug Fixes

* **Highcharts plugin:** disable tooltip lines sorting by default ([#233](https://github.com/gravity-ui/chartkit/issues/233)) ([423498e](https://github.com/gravity-ui/chartkit/commit/423498e931811d014c40206b199cb9cdac825bd9))

## [3.3.0](https://github.com/gravity-ui/chartkit/compare/v3.2.0...v3.3.0) (2023-08-17)


### Features

* **D3 plugin:** add axis grid settings ([#228](https://github.com/gravity-ui/chartkit/issues/228)) ([0a4c3c0](https://github.com/gravity-ui/chartkit/commit/0a4c3c04a6e861932054f3bcef59b9a6858f8d8d))
* **D3 plugin:** add basic bar chart ([#225](https://github.com/gravity-ui/chartkit/issues/225)) ([5806761](https://github.com/gravity-ui/chartkit/commit/58067616c8a4a69cc7f96116d3f5c0478250b31b))
* **D3 plugin:** add ticks pixel interval settings ([#232](https://github.com/gravity-ui/chartkit/issues/232)) ([cae265e](https://github.com/gravity-ui/chartkit/commit/cae265e8caeb30fee648138ba69505efba2fe413))
* **D3 plugin:** axis maxPadding options ([#231](https://github.com/gravity-ui/chartkit/issues/231)) ([89602a3](https://github.com/gravity-ui/chartkit/commit/89602a35f7b330b9474f6e0a02becca962cc0705))

## [3.2.0](https://github.com/gravity-ui/chartkit/compare/v3.1.3...v3.2.0) (2023-08-15)


### Features

* add D3 plugin ([#217](https://github.com/gravity-ui/chartkit/issues/217)) ([9815fb0](https://github.com/gravity-ui/chartkit/commit/9815fb087f08413dcd489b7ee11585199d4bd310))


### Bug Fixes

* bump yagr to 3.7.8 ([#224](https://github.com/gravity-ui/chartkit/issues/224)) ([dabdfc4](https://github.com/gravity-ui/chartkit/commit/dabdfc4e0bb9719a0b941945af037e9593178ae3))

## [3.1.3](https://github.com/gravity-ui/chartkit/compare/v3.1.2...v3.1.3) (2023-08-10)


### Bug Fixes

* bump yagr to 3.7.7 ([#220](https://github.com/gravity-ui/chartkit/issues/220)) ([e9af690](https://github.com/gravity-ui/chartkit/commit/e9af6909602ff4e60d8a850b35b469753e068c30))

## [3.1.2](https://github.com/gravity-ui/chartkit/compare/v3.1.1...v3.1.2) (2023-08-09)


### Bug Fixes

* bumped yagr to 3.7.6 ([#218](https://github.com/gravity-ui/chartkit/issues/218)) ([89d4858](https://github.com/gravity-ui/chartkit/commit/89d4858eadde0829a30b77603656bd1c3caccfd0))

## [3.1.1](https://github.com/gravity-ui/chartkit/compare/v3.1.0...v3.1.1) (2023-08-04)


### Bug Fixes

* bumped yagr to 3.7.5 ([#214](https://github.com/gravity-ui/chartkit/issues/214)) ([5d24852](https://github.com/gravity-ui/chartkit/commit/5d248529fec2a85306f8409d647c9f6a8eb79c6a))
* **Highcharts plugin:** revert 'show totals of selected series on leg… ([#215](https://github.com/gravity-ui/chartkit/issues/215)) ([d7dd0c4](https://github.com/gravity-ui/chartkit/commit/d7dd0c472cde1d3ab8a82ab48671cb71cd47d9c6))
* **Highcharts plugin:** revert 'show totals of selected series on legend click' ([d7dd0c4](https://github.com/gravity-ui/chartkit/commit/d7dd0c472cde1d3ab8a82ab48671cb71cd47d9c6))

## [3.1.0](https://github.com/gravity-ui/chartkit/compare/v3.0.0...v3.1.0) (2023-07-26)


### Features

* bump yagr to 3.7.0 ([#213](https://github.com/gravity-ui/chartkit/issues/213)) ([3cf2bf3](https://github.com/gravity-ui/chartkit/commit/3cf2bf31374e8951515d09bfc5be78356bff8897))
* custom react tooltip support in Yagr type widgets ([#211](https://github.com/gravity-ui/chartkit/issues/211)) ([800749d](https://github.com/gravity-ui/chartkit/commit/800749da7ba643f9963139b271ac33c1d70de04b))

## [3.0.0](https://github.com/gravity-ui/chartkit/compare/v2.13.0...v3.0.0) (2023-07-17)


### ⚠ BREAKING CHANGES

* update @gravity-ui/uikit to v5 ([#206](https://github.com/gravity-ui/chartkit/pull/206))
* update @gravity-ui/yagr to v3 ([#202](https://github.com/gravity-ui/chartkit/pull/202))
* change moment to @gravity-ui/date-utils ([#198](https://github.com/gravity-ui/chartkit/pull/198))
* move `sort` property to higher level ([#208](https://github.com/gravity-ui/chartkit/pull/208)). Now this property does not enabled in `TooltipData`, but still enabled in `HighchartsWidgetData.tooltip`

### Features

* add `pluginRef` property ([#195](https://github.com/gravity-ui/chartkit/pull/195))

## [2.13.0](https://github.com/gravity-ui/chartkit/compare/v2.12.0...v2.13.0) (2023-06-30)


### Features

* **Yagr plugin:** update to v 2.2.6 ([#186](https://github.com/gravity-ui/chartkit/issues/186)) ([bddd692](https://github.com/gravity-ui/chartkit/commit/bddd6920742b398b35ce4ef6d8b78d87d50148db))

## [2.12.0](https://github.com/gravity-ui/chartkit/compare/v2.11.0...v2.12.0) (2023-06-30)


### Features

* add renderPluginLoader property ([#184](https://github.com/gravity-ui/chartkit/issues/184)) ([3955d2f](https://github.com/gravity-ui/chartkit/commit/3955d2f1995fb204c16cda53e96b4eca50c2ef0e))

## [2.11.0](https://github.com/gravity-ui/chartkit/compare/v2.10.1...v2.11.0) (2023-06-20)


### Features

* add renderError property ([#175](https://github.com/gravity-ui/chartkit/issues/175)) ([84c03a9](https://github.com/gravity-ui/chartkit/commit/84c03a9f8516e9fb846e25a920aa82b00c660a02))


### Bug Fixes

* reset "No data" error on change data ([ac0da94](https://github.com/gravity-ui/chartkit/commit/ac0da94fd21ff558a739c00b8904645d5ba006ef))

## [2.10.1](https://github.com/gravity-ui/chartkit/compare/v2.10.0...v2.10.1) (2023-06-19)


### Bug Fixes

* **Highcharts plugin:** show totals of selected series on legend click ([#176](https://github.com/gravity-ui/chartkit/issues/176)) ([ac7fe22](https://github.com/gravity-ui/chartkit/commit/ac7fe224363f7379f6dd35db0a3a682cdc7a2bc2))

## [2.10.0](https://github.com/gravity-ui/chartkit/compare/v2.9.0...v2.10.0) (2023-06-05)


### Features

* **Yagr:** update to v2.2.5 ([#173](https://github.com/gravity-ui/chartkit/issues/173)) ([c0e57b6](https://github.com/gravity-ui/chartkit/commit/c0e57b6e939d46984dff7835d503b509d9448200))

## [2.9.0](https://github.com/gravity-ui/chartkit/compare/v2.8.1...v2.9.0) (2023-05-31)


### Features

* **Highcharts plugin:** add `tooltip.sort` configuration ([#170](https://github.com/gravity-ui/chartkit/issues/170)) ([0825a91](https://github.com/gravity-ui/chartkit/commit/0825a91155592d9e06dbdd452547a0c31b71c07a))

## [2.8.1](https://github.com/gravity-ui/chartkit/compare/v2.8.0...v2.8.1) (2023-05-30)


### Bug Fixes

* **options:** fixed default options for yAxis title color ([#168](https://github.com/gravity-ui/chartkit/issues/168)) ([52bf4cc](https://github.com/gravity-ui/chartkit/commit/52bf4cca79770982e9584e89c9a408086850acd5))

## [2.8.0](https://github.com/gravity-ui/chartkit/compare/v2.7.2...v2.8.0) (2023-05-23)


### Features

* **Highcharts plugin:** rework tooltip pinning api ([#166](https://github.com/gravity-ui/chartkit/issues/166)) ([9ca62e4](https://github.com/gravity-ui/chartkit/commit/9ca62e4d01d62f36de0c4866e0d21728ca2aa25c))

## [2.7.2](https://github.com/gravity-ui/chartkit/compare/v2.7.1...v2.7.2) (2023-05-17)


### Bug Fixes

* **Highcharts plugin:** add metaKey property to SeriesClickEventObject type ([#164](https://github.com/gravity-ui/chartkit/issues/164)) ([3484561](https://github.com/gravity-ui/chartkit/commit/34845618e4eec8c48e3870d4187855d39fb857e3))

## [2.7.1](https://github.com/gravity-ui/chartkit/compare/v2.7.0...v2.7.1) (2023-05-17)


### Bug Fixes

* remove onSeriesClick due to it uselessness ([#162](https://github.com/gravity-ui/chartkit/issues/162)) ([ca993d6](https://github.com/gravity-ui/chartkit/commit/ca993d6987f9c0a4ade0c154eb25d99a6d7e0027))

## [2.7.0](https://github.com/gravity-ui/chartkit/compare/v2.6.0...v2.7.0) (2023-05-10)


### Features

* **Highcharts plugin:** add config.onSeriesClick property ([#160](https://github.com/gravity-ui/chartkit/issues/160)) ([212ce4b](https://github.com/gravity-ui/chartkit/commit/212ce4b49693ef256ed2e46cb44d863a951020ac))

## [2.6.0](https://github.com/gravity-ui/chartkit/compare/v2.5.0...v2.6.0) (2023-05-04)


### Features

* add React@18 as peer dependency ([#158](https://github.com/gravity-ui/chartkit/issues/158)) ([2991c11](https://github.com/gravity-ui/chartkit/commit/2991c1138781692451582e99d8f9c7eb51a8c9aa))

## [2.5.0](https://github.com/gravity-ui/chartkit/compare/v2.4.1...v2.5.0) (2023-05-03)


### Features

* **Highcharts plugin:** add config.tooltip property ([#156](https://github.com/gravity-ui/chartkit/issues/156)) ([8a8229e](https://github.com/gravity-ui/chartkit/commit/8a8229e4ee8401a8cfce4d0689a047e830d1a5e9))

## [2.4.1](https://github.com/gravity-ui/chartkit/compare/v2.4.0...v2.4.1) (2023-04-19)


### Bug Fixes

* **Highcharts plugin:** Replace deprecated event.path ([#153](https://github.com/gravity-ui/chartkit/issues/153)) ([23be4a9](https://github.com/gravity-ui/chartkit/commit/23be4a96479820a69534098100140cd9a3fad45a))

## [2.4.0](https://github.com/gravity-ui/chartkit/compare/v2.3.1...v2.4.0) (2023-04-13)


### Features

* **Yagr:** update to v2.2.4 ([#150](https://github.com/gravity-ui/chartkit/issues/150)) ([7b7ab46](https://github.com/gravity-ui/chartkit/commit/7b7ab4632f6ece68dc05e1bec5949283e4307f88))

## [2.3.1](https://github.com/gravity-ui/chartkit/compare/v2.3.0...v2.3.1) (2023-04-12)


### Bug Fixes

* **Highcharts plugin:** navigator series visibility on legend item click ([#148](https://github.com/gravity-ui/chartkit/issues/148)) ([ae7d38b](https://github.com/gravity-ui/chartkit/commit/ae7d38b3ffa8d4b037a762bf26f4e68b504c7886))

## [2.3.0](https://github.com/gravity-ui/chartkit/compare/v2.2.2...v2.3.0) (2023-04-11)


### Features

* **Indicator plugin:** add onRender ([#145](https://github.com/gravity-ui/chartkit/issues/145)) ([3a044c0](https://github.com/gravity-ui/chartkit/commit/3a044c08583cd96bd08e3fb29a89c06ca9a6be18))
* **Indicator plugin:** add renderTime ([3a044c0](https://github.com/gravity-ui/chartkit/commit/3a044c08583cd96bd08e3fb29a89c06ca9a6be18))

## [2.2.2](https://github.com/gravity-ui/chartkit/compare/v2.2.1...v2.2.2) (2023-03-28)


### Bug Fixes

* **Highcharts plugin:** fix legend item click ([#142](https://github.com/gravity-ui/chartkit/issues/142)) ([a64f1b9](https://github.com/gravity-ui/chartkit/commit/a64f1b962bec45bfd2568110c1c9050fc9d75807))

## [2.2.1](https://github.com/gravity-ui/chartkit/compare/v2.2.0...v2.2.1) (2023-03-27)


### Bug Fixes

* **Highcharts plugin:** proper message for empty data ([#140](https://github.com/gravity-ui/chartkit/issues/140)) ([ee41ace](https://github.com/gravity-ui/chartkit/commit/ee41ace81ddaa88601b584273a7759dfe1dbe1c9))

## [2.2.0](https://github.com/gravity-ui/chartkit/compare/v2.1.0...v2.2.0) (2023-03-21)


### Features

* **Higcharts plugin:** add type for manageTooltipConfig ([#139](https://github.com/gravity-ui/chartkit/issues/139)) ([f781cca](https://github.com/gravity-ui/chartkit/commit/f781cca112bb1e87607d24916aa38bf44fe2abf6))


### Bug Fixes

* **Highcharts:** fix resetZoomButton styles ([#137](https://github.com/gravity-ui/chartkit/issues/137)) ([07f610e](https://github.com/gravity-ui/chartkit/commit/07f610e443f2c9a2543ac68bbff443112a1d650a))

## [2.1.0](https://github.com/gravity-ui/chartkit/compare/v2.0.0...v2.1.0) (2023-03-13)


### Features

* **Highcharts:** add linesLimit property to HighchartsWidgetData.config ([#135](https://github.com/gravity-ui/chartkit/issues/135)) ([91d16a3](https://github.com/gravity-ui/chartkit/commit/91d16a32aad00fb683c68f3f39a6477f14f18c33))

## [2.0.0](https://github.com/gravity-ui/chartkit/compare/v1.6.7...v2.0.0) (2023-03-09)


### ⚠ BREAKING CHANGES

* update uikit up to 4 ([#133](https://github.com/gravity-ui/chartkit/issues/133))

### Features

* update uikit up to 4 ([#133](https://github.com/gravity-ui/chartkit/issues/133)) ([8ae0c8d](https://github.com/gravity-ui/chartkit/commit/8ae0c8d179273a448de8f670dfe1b3f2314c0523))

## [1.6.7](https://github.com/gravity-ui/chartkit/compare/v1.6.6...v1.6.7) (2023-02-21)


### Bug Fixes

* fix check if chart exists before adjust font size ([#130](https://github.com/gravity-ui/chartkit/issues/130)) ([d81c6b2](https://github.com/gravity-ui/chartkit/commit/d81c6b2e4c64b04f7d62b684c46133ab9177a479))

## [1.6.6](https://github.com/gravity-ui/chartkit/compare/v1.6.5...v1.6.6) (2023-02-21)


### Bug Fixes

* add check if chart exists before adjust font size ([#128](https://github.com/gravity-ui/chartkit/issues/128)) ([451e3c1](https://github.com/gravity-ui/chartkit/commit/451e3c119858adffc02fede05eb9f91407b6e31c))

## [1.6.5](https://github.com/gravity-ui/chartkit/compare/v1.6.4...v1.6.5) (2023-02-10)


### Bug Fixes

* **Highcharts plugin:** fix optional id usage for series identifier ([#125](https://github.com/gravity-ui/chartkit/issues/125)) ([f08b414](https://github.com/gravity-ui/chartkit/commit/f08b4145360db78c9efc6bd056772cd9f21a5fdb))

## [1.6.4](https://github.com/gravity-ui/chartkit/compare/v1.6.3...v1.6.4) (2023-02-09)


### Bug Fixes

* **Highcharts plugin:** fix on legend item click when it has duplicate name ([#123](https://github.com/gravity-ui/chartkit/issues/123)) ([005b9d2](https://github.com/gravity-ui/chartkit/commit/005b9d20d0613f3e98d487c8c72c50ec713870ec))

## [1.6.3](https://github.com/gravity-ui/chartkit/compare/v1.6.2...v1.6.3) (2023-02-08)


### Bug Fixes

* **Highcharts plugin:** fix updating point x value ([#121](https://github.com/gravity-ui/chartkit/issues/121)) ([0ffe89f](https://github.com/gravity-ui/chartkit/commit/0ffe89fb9f6112166765dd997cf549c6ca2665d9))

## [1.6.2](https://github.com/gravity-ui/chartkit/compare/v1.6.1...v1.6.2) (2023-01-24)


### Bug Fixes

* **Highcharts plugin:** fix tooltip behaviour ([#119](https://github.com/gravity-ui/chartkit/issues/119)) ([5dffcc3](https://github.com/gravity-ui/chartkit/commit/5dffcc3224b415a2e64fe331a4a72a4f90266ae2))
* **Highcharts plugin:** fix tooltip behaviour for onChartLoad & onRender callbacks ([5dffcc3](https://github.com/gravity-ui/chartkit/commit/5dffcc3224b415a2e64fe331a4a72a4f90266ae2))

## [1.6.1](https://github.com/gravity-ui/chartkit/compare/v1.6.0...v1.6.1) (2023-01-24)


### Bug Fixes

* add export type for onChartLoad & onRender ([#117](https://github.com/gravity-ui/chartkit/issues/117)) ([e8b4f58](https://github.com/gravity-ui/chartkit/commit/e8b4f586335581df82f13b3f476afb0316e6e598))
* add types export ([e8b4f58](https://github.com/gravity-ui/chartkit/commit/e8b4f586335581df82f13b3f476afb0316e6e598))

## [1.6.0](https://github.com/gravity-ui/chartkit/compare/v1.5.2...v1.6.0) (2023-01-23)


### Features

* add onRender & onChartLoad calbacks ([#111](https://github.com/gravity-ui/chartkit/issues/111)) ([f23c008](https://github.com/gravity-ui/chartkit/commit/f23c008c5c049c813e6704edb1654c90707d00af))

## [1.5.2](https://github.com/gravity-ui/chartkit/compare/v1.5.1...v1.5.2) (2022-12-20)


### Bug Fixes

* **Highcharts plugin:** add widget rendering time ([#109](https://github.com/gravity-ui/chartkit/issues/109)) ([0db5c73](https://github.com/gravity-ui/chartkit/commit/0db5c737e4de588decb6cc191fa624db8b2119b4))

## [1.5.1](https://github.com/gravity-ui/chartkit/compare/v1.5.0...v1.5.1) (2022-12-20)


### Bug Fixes

* **Highcharts plugin:** add merging serie stack name if it already exists ([#107](https://github.com/gravity-ui/chartkit/issues/107)) ([fa73b55](https://github.com/gravity-ui/chartkit/commit/fa73b5554a491f20c109416d979e74c3b9d7e2c3))

## [1.5.0](https://github.com/gravity-ui/chartkit/compare/v1.4.3...v1.5.0) (2022-12-19)


### Features

* add stacking positive and mixed values in stacked area ([#105](https://github.com/gravity-ui/chartkit/issues/105)) ([3f0cc62](https://github.com/gravity-ui/chartkit/commit/3f0cc628613aad1016b009253e09a8682ca05d2c))

## [1.4.3](https://github.com/gravity-ui/chartkit/compare/v1.4.2...v1.4.3) (2022-12-14)


### Bug Fixes

* **Highcharts plugin:** fix colorAxis legend title color ([#100](https://github.com/gravity-ui/chartkit/issues/100)) ([06c992a](https://github.com/gravity-ui/chartkit/commit/06c992a5a614798a475aa7c3358058ed7080c6c1))
* **Highcharts plugin:** remove tooltip lines sorting ([#103](https://github.com/gravity-ui/chartkit/issues/103)) ([5e57035](https://github.com/gravity-ui/chartkit/commit/5e57035b7c1d572d66926c48889e8b5905399592))
* **Yagr plugin:** add core styles import ([#104](https://github.com/gravity-ui/chartkit/issues/104)) ([4de763d](https://github.com/gravity-ui/chartkit/commit/4de763d7f502f4bacf202beddeb0e5ef27381917))

## [1.4.2](https://github.com/gravity-ui/chartkit/compare/v1.4.1...v1.4.2) (2022-12-13)


### Bug Fixes

* **Highcharts plugin:** fix pie halo on mobile devices ([#97](https://github.com/gravity-ui/chartkit/issues/97)) ([3b4a0b4](https://github.com/gravity-ui/chartkit/commit/3b4a0b46ee6512b8b941ef768c85804b4daf7638))

## [1.4.1](https://github.com/gravity-ui/chartkit/compare/v1.4.0...v1.4.1) (2022-12-12)


### Bug Fixes

* fix Hide all and Show all button ([#95](https://github.com/gravity-ui/chartkit/issues/95)) ([4e404e6](https://github.com/gravity-ui/chartkit/commit/4e404e626ad20f455c05ec958b828b7a193b8f9b))

## [1.4.0](https://github.com/gravity-ui/chartkit/compare/v1.3.0...v1.4.0) (2022-12-09)


### Features

* update chartkit to new yagr ([#93](https://github.com/gravity-ui/chartkit/issues/93)) ([e89f0db](https://github.com/gravity-ui/chartkit/commit/e89f0db55fa792922b24ce23c562c35270de3722))

## [1.3.0](https://github.com/gravity-ui/chartkit/compare/v1.2.0...v1.3.0) (2022-12-09)


### Features

* **Highcharts:** add CkHighchartsSeriesOptionsType type ([#92](https://github.com/gravity-ui/chartkit/issues/92)) ([36b9d75](https://github.com/gravity-ui/chartkit/commit/36b9d75779fdde4ef98e8de5db3fbb515dc44662))


### Bug Fixes

* **Highcharts:** fix widget config type ([#89](https://github.com/gravity-ui/chartkit/issues/89)) ([988c074](https://github.com/gravity-ui/chartkit/commit/988c074ead25027e9d7e2c5ec0443c8d428ae35c))

## [1.2.0](https://github.com/gravity-ui/chartkit/compare/v1.1.0...v1.2.0) (2022-12-09)


### Features

* update yagr to 2.1.0 ([#87](https://github.com/gravity-ui/chartkit/issues/87)) ([5dfd6d0](https://github.com/gravity-ui/chartkit/commit/5dfd6d0098729b4813f6a783457e40203e269272))

## [1.1.0](https://github.com/gravity-ui/chartkit/compare/v1.0.0...v1.1.0) (2022-12-08)

### Features

- add export of all yagr lib types to yagr plugin

### Bug Fixes

- fix config object merging in `useWidgetData` yagr plugin hook

## [1.0.0](https://github.com/gravity-ui/chartkit/compare/v0.13.0...v1.0.0) (2022-12-07)

### ⚠ BREAKING CHANGES

- update Yagr to v2. Read more about [changes](https://github.com/yandex-cloud/yagr/blob/master/CHANGELOG.md#200-19-04-2022)

## [0.13.0](https://github.com/gravity-ui/chartkit/compare/v0.12.3...v0.13.0) (2022-12-05)

### Features

- remove direct import @gravity-ui/uikit styles in ChartKit component ([#80](https://github.com/gravity-ui/chartkit/issues/80)) ([49642d7](https://github.com/gravity-ui/chartkit/commit/49642d7cfbd358a399ead674b2d3a040b05bf669))

## [0.12.3](https://github.com/gravity-ui/chartkit/compare/v0.12.2...v0.12.3) (2022-12-01)

### Bug Fixes

- **Yagr:** added common no-data case handling ([#78](https://github.com/gravity-ui/chartkit/issues/78)) ([100efaa](https://github.com/gravity-ui/chartkit/commit/100efaaff20e03048146ca084ee91c2be2568640))

## [0.12.2](https://github.com/gravity-ui/chartkit/compare/v0.12.1...v0.12.2) (2022-11-30)

### Bug Fixes

- **ChartKit:** id not to be new on every render ([#76](https://github.com/gravity-ui/chartkit/issues/76)) ([230a992](https://github.com/gravity-ui/chartkit/commit/230a992fe99a176bbf85cbef363ccac45db7b3b4))

## [0.12.1](https://github.com/gravity-ui/chartkit/compare/v0.12.0...v0.12.1) (2022-11-22)

### Bug Fixes

- **Highcharts plugin:** remove style for chart background color ([#73](https://github.com/gravity-ui/chartkit/issues/73)) ([481b2f5](https://github.com/gravity-ui/chartkit/commit/481b2f5fe07d818f37ba220f70fbad14690b39ba))

## [0.12.0](https://github.com/gravity-ui/chartkit/compare/v0.11.1...v0.12.0) (2022-11-22)

### Features

- add support border color setting ([defdcf7](https://github.com/gravity-ui/chartkit/commit/defdcf768d33fe11f9de8dc14a1e9561c034f6ea))

## [0.11.1](https://github.com/gravity-ui/chartkit/compare/v0.11.0...v0.11.1) (2022-11-21)

### Bug Fixes

- **Highcharts plugin:** fix tooltip holidays handling ([#69](https://github.com/gravity-ui/chartkit/issues/69)) ([9bc3f8c](https://github.com/gravity-ui/chartkit/commit/9bc3f8c7a62d3b269626be87a46de1d8a6949f57))

## [0.11.0](https://github.com/gravity-ui/chartkit/compare/v0.10.1...v0.11.0) (2022-11-18)

### Features

- types improvements ([#67](https://github.com/gravity-ui/chartkit/issues/67)) ([33b4f07](https://github.com/gravity-ui/chartkit/commit/33b4f07a24abdfde52005ddbbf17fb7a25817beb))

## [0.10.1](https://github.com/gravity-ui/chartkit/compare/v0.10.0...v0.10.1) (2022-11-18)

### Bug Fixes

- **Highcharts plugin:** add Highcharts lib type export ([#65](https://github.com/gravity-ui/chartkit/issues/65)) ([de24a26](https://github.com/gravity-ui/chartkit/commit/de24a264197441b21261438808838e5fbd0a8402))

## [0.10.0](https://github.com/gravity-ui/chartkit/compare/v0.9.1...v0.10.0) (2022-11-18)

### Features

- add highcharts plugin ([#61](https://github.com/gravity-ui/chartkit/issues/61)) ([9329ede](https://github.com/gravity-ui/chartkit/commit/9329edeaba8c4ef84b1fc30bb7196ba350dc3abd))

### Bug Fixes

- yagr & indicator types fixes ([#64](https://github.com/gravity-ui/chartkit/issues/64)) ([479c552](https://github.com/gravity-ui/chartkit/commit/479c552f5ce1890451f3f104fc8efb730f2baf67))

## [0.9.1](https://github.com/gravity-ui/chartkit/compare/v0.9.0...v0.9.1) (2022-11-14)

### Bug Fixes

- fix yagr theme initialization ([#59](https://github.com/gravity-ui/chartkit/issues/59)) ([7247873](https://github.com/gravity-ui/chartkit/commit/724787380b8d81f6dfdaae1f6e5c1b806af32e3c))

## [0.9.0](https://github.com/gravity-ui/chartkit/compare/v0.8.0...v0.9.0) (2022-11-08)

### Features

- add isMobile property ([#57](https://github.com/gravity-ui/chartkit/issues/57)) ([a2e87ed](https://github.com/gravity-ui/chartkit/commit/a2e87edf1d05705fb92c2571b5a71496c48d9215))

## [0.8.0](https://github.com/gravity-ui/chartkit/compare/v0.7.2...v0.8.0) (2022-10-04)

### Features

- move to @gravity-ui/i18n ([#45](https://github.com/gravity-ui/chartkit/issues/45)) ([ad401d8](https://github.com/gravity-ui/chartkit/commit/ad401d85bf50ab4ceb0ae8a837c4b11cd36a4acd))

### Bug Fixes

- add ChartKitOnError type export ([#54](https://github.com/gravity-ui/chartkit/issues/54)) ([7660be7](https://github.com/gravity-ui/chartkit/commit/7660be756cd3ec1057aa9fd4bb45226c9632e80f))

## [0.7.2](https://github.com/gravity-ui/chartkit/compare/v0.7.1...v0.7.2) (2022-10-03)

### Bug Fixes

- package.json fixes ([#50](https://github.com/gravity-ui/chartkit/issues/50)) ([aca306d](https://github.com/gravity-ui/chartkit/commit/aca306dc8872951a48c1db0362ae1912138d72ed))

## [0.7.1](https://github.com/gravity-ui/chartkit/compare/v0.7.0...v0.7.1) (2022-10-03)

### Bug Fixes

- move to gravity-ui configs ([#48](https://github.com/gravity-ui/chartkit/issues/48)) ([620587b](https://github.com/gravity-ui/chartkit/commit/620587b41febade698f12e67506aab683934e7b3))

## [0.7.0](https://github.com/yandex-cloud/chartkit/compare/v0.6.0...v0.7.0) (2022-10-01)

### Features

- use gravity-ui/uikit instead of yandex-cloud/uikit ([#46](https://github.com/yandex-cloud/chartkit/issues/46)) ([afb2300](https://github.com/yandex-cloud/chartkit/commit/afb230036bb26573159e5f03e0972653b6692d86))

## [0.6.0](https://github.com/yandex-cloud/chartkit/compare/v0.5.4...v0.6.0) (2022-08-12)

### Features

- remove uikit css variables proxing ([#43](https://github.com/yandex-cloud/chartkit/issues/43)) ([4d5131e](https://github.com/yandex-cloud/chartkit/commit/4d5131e0d77270e44bef94f0ba05c9fc5c317704))

## [0.5.4](https://github.com/yandex-cloud/chartkit/compare/v0.5.3...v0.5.4) (2022-08-08)

### Bug Fixes

- add Yagr type export ([#42](https://github.com/yandex-cloud/chartkit/issues/42)) ([a8b9475](https://github.com/yandex-cloud/chartkit/commit/a8b94755bbb0d42652db3e4266e0ca04481ad99f))
- npm vulnerabilities fixes ([#40](https://github.com/yandex-cloud/chartkit/issues/40)) ([1509bcf](https://github.com/yandex-cloud/chartkit/commit/1509bcf87a50d9281c3ea47074c694db429ad5d4))

## [0.5.3](https://github.com/yandex-cloud/chartkit/compare/v0.5.2...v0.5.3) (2022-08-01)

### Bug Fixes

- dev and peer dependencies fixes ([#36](https://github.com/yandex-cloud/chartkit/issues/36)) ([faeccd9](https://github.com/yandex-cloud/chartkit/commit/faeccd9aca9b84ee02edeadef3db2d2abeedb143))

## [0.5.2](https://github.com/yandex-cloud/chartkit/compare/v0.5.1...v0.5.2) (2022-07-28)

### Bug Fixes

- Indicator onLoad invocation fixes ([#34](https://github.com/yandex-cloud/chartkit/issues/34)) ([95fafc3](https://github.com/yandex-cloud/chartkit/commit/95fafc381bbafe47173f802310a67e7ced243d80))

## [0.5.1](https://github.com/yandex-cloud/chartkit/compare/v0.5.0...v0.5.1) (2022-07-27)

### Bug Fixes

- error handling fixes ([#31](https://github.com/yandex-cloud/chartkit/issues/31)) ([e20fb9d](https://github.com/yandex-cloud/chartkit/commit/e20fb9df1d811efa08a8a68110b1a6819a384af4))

## [0.5.0](https://github.com/yandex-cloud/chartkit/compare/v0.4.0...v0.5.0) (2022-07-25)

### Features

- add chartkit-error ([#28](https://github.com/yandex-cloud/chartkit/issues/28)) ([8342073](https://github.com/yandex-cloud/chartkit/commit/83420738dd431fa1ce2b96f18631f84ca36ed4af))
- add indicator chart ([#30](https://github.com/yandex-cloud/chartkit/issues/30)) ([4f465de](https://github.com/yandex-cloud/chartkit/commit/4f465de3afdee721f96868d975f3aee647177f76))
- change error handling ([#29](https://github.com/yandex-cloud/chartkit/issues/29)) ([993958a](https://github.com/yandex-cloud/chartkit/commit/993958a68e1c4376e037bd006d6b19f013b58cfb))

### Bug Fixes

- remove react-dom from peer dependencies ([#26](https://github.com/yandex-cloud/chartkit/issues/26)) ([22b6525](https://github.com/yandex-cloud/chartkit/commit/22b6525c767104e56cc51cf5dee5340253f7c080))

## [0.4.0](https://github.com/yandex-cloud/chartkit/compare/v0.3.1...v0.4.0) (2022-07-18)

### Features

- add onError property ([#24](https://github.com/yandex-cloud/chartkit/issues/24)) ([0b51f19](https://github.com/yandex-cloud/chartkit/commit/0b51f195612cb80ab8e40b5d115eb7650f986888))

## [0.3.1](https://github.com/yandex-cloud/chartkit/compare/v0.3.0...v0.3.1) (2022-07-14)

### Bug Fixes

- add test for settings ([#21](https://github.com/yandex-cloud/chartkit/issues/21)) ([b848503](https://github.com/yandex-cloud/chartkit/commit/b8485032d9ab14edda0a8f193f9174e3a6c687bf))
- build task fixes ([#23](https://github.com/yandex-cloud/chartkit/issues/23)) ([2f13233](https://github.com/yandex-cloud/chartkit/commit/2f13233005d8fe7d10d496464ec3aed0a9ea5743))

## [0.3.0](https://github.com/yandex-cloud/chartkit/compare/v0.2.0...v0.3.0) (2022-07-13)

### Features

- add root types export ([#18](https://github.com/yandex-cloud/chartkit/issues/18)) ([06265a1](https://github.com/yandex-cloud/chartkit/commit/06265a10f518836ac63f2b847e73dd19b3e2e8ca))

## [0.2.0](https://github.com/yandex-cloud/chartkit/compare/v0.1.1...v0.2.0) (2022-07-11)

### Features

- add cn lib ([#10](https://github.com/yandex-cloud/chartkit/issues/10)) ([796bdda](https://github.com/yandex-cloud/chartkit/commit/796bdda22fbf69ea8fc37965486e358ea3779a7e))
- add i18n ([#13](https://github.com/yandex-cloud/chartkit/issues/13)) ([3f0204b](https://github.com/yandex-cloud/chartkit/commit/3f0204bb949aeb596632b3479d7e5ee130d91225))
- add reflow handler ([#15](https://github.com/yandex-cloud/chartkit/issues/15)) ([80210af](https://github.com/yandex-cloud/chartkit/commit/80210af775ca7476f107f6ecc2ae9983baa9a8e3))
- add yagr plugin types export ([#17](https://github.com/yandex-cloud/chartkit/issues/17)) ([6e4cf1d](https://github.com/yandex-cloud/chartkit/commit/6e4cf1dc5cc584a9bda99b39122f489ed35f90e2))
- change lib structure ([#7](https://github.com/yandex-cloud/chartkit/issues/7)) ([dfb6ed8](https://github.com/yandex-cloud/chartkit/commit/dfb6ed839fd49a13006e75bca77abfd43849653b))

### Bug Fixes

- change cn workflow ([#12](https://github.com/yandex-cloud/chartkit/issues/12)) ([aba5148](https://github.com/yandex-cloud/chartkit/commit/aba5148237aa0dd0bfd89744c77e30ebbcbcb90e))
- downgrade i18n to v0.5.0 ([#16](https://github.com/yandex-cloud/chartkit/issues/16)) ([454985a](https://github.com/yandex-cloud/chartkit/commit/454985a6c339775ebc0a96d77a20792b31b305c7))
- move all storybook decorators into one ([#14](https://github.com/yandex-cloud/chartkit/issues/14)) ([de1e8e9](https://github.com/yandex-cloud/chartkit/commit/de1e8e90325142e41ece8edc785119440b49fa0c))

### [0.1.1](https://www.github.com/yandex-cloud/ChartKit/compare/v0.1.0...v0.1.1) (2022-02-17)

### Bug Fixes

- add publishConfig ([5cfdfff](https://www.github.com/yandex-cloud/ChartKit/commit/5cfdfffbdcafb8baeb05338ef07dd3a602c51797))

## 0.1.0 (2022-02-17)

### Bug Fixes

- init ([2804dac](https://www.github.com/yandex-cloud/ChartKit/commit/2804dacfd0f11e15cda6a84ca22172bf2d74b532))
- init ([4b747d4](https://www.github.com/yandex-cloud/ChartKit/commit/4b747d409122fc4ae330040e75e273ee9a602bcf))
