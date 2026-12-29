# Changelog

All notable changes to this project will be documented in this file. See [release-please](https://github.com/googleapis/release-please) for how entries are generated.

## [0.4.2](https://github.com/syn7xx/testops-mcp-server/compare/v0.4.1...v0.4.2) (2026-12-29)


### Build System

* show dependency and CI changes in the changelog ([#30](https://github.com/syn7xx/testops-mcp-server/issues/30)) ([1d18c0f](https://github.com/syn7xx/testops-mcp-server/commit/1d18c0ff4ed55a191fc8c1c6286c4ac5be6b2b3f))

## [0.4.1](https://github.com/syn7xx/testops-mcp-server/compare/v0.4.0...v0.4.1) (2026-12-29)


### Miscellaneous

* release 0.4.1 with the dependency security fixes ([#28](https://github.com/syn7xx/testops-mcp-server/issues/28)) ([317ae87](https://github.com/syn7xx/testops-mcp-server/commit/317ae87e6c5b7f099cf6d595442fd9c853ddc635))

## [0.4.0](https://github.com/syn7xx/testops-mcp-server/compare/v0.3.2...v0.4.0) (2026-06-27)


### Features

* add 7 new tools for launch, testplan, testcase, and project ([a566d2c](https://github.com/syn7xx/testops-mcp-server/commit/a566d2c671784f35ce07cb114f80e1b3fe8d4908))

## [0.3.2](https://github.com/syn7xx/testops-mcp-server/compare/v0.3.1...v0.3.2) (2026-06-27)


### Reverts

* remove Codecov and GitGuardian (unavailable in Russia) ([db58b21](https://github.com/syn7xx/testops-mcp-server/commit/db58b216e561c0a89f7d00b1276408386860b9af))

## [0.3.1](https://github.com/syn7xx/testops-mcp-server/compare/v0.3.0...v0.3.1) (2026-05-27)

## [0.3.0](https://github.com/syn7xx/testops-mcp-server/compare/v0.2.5...v0.3.0) (2026-05-27)


### Features

* **test-case:** create tool with steps, CFV, pagination ([546822c](https://github.com/syn7xx/testops-mcp-server/commit/546822cf6d4a0ca73376a83b844dfd6e1ad2ad0f))

## [0.2.5](https://github.com/syn7xx/testops-mcp-server/compare/v0.2.4...v0.2.5) (2026-04-21)


### Bug Fixes

* **lint:** satisfy airbnb rules without disabling them ([b58efac](https://github.com/syn7xx/testops-mcp-server/commit/b58efac77d73cd6779b8af41cad18db65a8fd68f))

## [0.2.4](https://github.com/syn7xx/testops-mcp-server/compare/v0.2.3...v0.2.4) (2026-04-21)

## 0.2.3 (2026-04-21)


### Features

* add testcase_get_step alias and clarify scenario vs detail ([3b0bc35](https://github.com/syn7xx/testops-mcp-server/commit/3b0bc35233ed162babfe96262e1171941bcc4ec6))
* add testcase_list_in_tree MCP tool ([b606284](https://github.com/syn7xx/testops-mcp-server/commit/b606284b8e8aacf7f1632114fd84625b398181aa))
* CI, lint, CLI parsing, JWT 401 retry, MCP docs ([e091df4](https://github.com/syn7xx/testops-mcp-server/commit/e091df40cfbe73a9066f638f20b03276e1211876))
* initial release 0.1.0 ([2ea3134](https://github.com/syn7xx/testops-mcp-server/commit/2ea3134b8b9ec00f4623f2cf282b220e41da92f0))
* launch MCP tools and test plan run/sync ([825c7de](https://github.com/syn7xx/testops-mcp-server/commit/825c7deda798fb3a638e3b3099e3fb352b55c137))
* launch_stop, no-content HTTP handling, docs and API errors ([f8015f3](https://github.com/syn7xx/testops-mcp-server/commit/f8015f3dd5be2091f3e1412ea2bc1e0908fb6ed5))


### Bug Fixes

* add shebang for CLI executable ([7d30c58](https://github.com/syn7xx/testops-mcp-server/commit/7d30c58b0e446031f74ce1d9672d51e7d7480868))
* CFV null-safety, release changelog staging, scenario step API shape ([220f657](https://github.com/syn7xx/testops-mcp-server/commit/220f6572b1346dd28f9476edbd8c5a3b718ef289))

## [0.1.5] - 2026-04-03

### Added

- MCP tool `testcase_list_in_tree` (project tree node listing with `treeId`)
- MCP tool `testcase_get_step` as an alias of `testcase_get_scenario` (steps and expected results)

### Changed

- Clearer tool descriptions for scenario vs detail; README test-case table
- Release tooling: `preset` for conventional-changelog as `{ "name": "conventionalcommits" }`; npm `overrides` for `conventional-changelog-conventionalcommits`

## [0.1.4] - 2026-04-03

### Added

- `prepublishOnly` runs `npm run build` before every `npm publish` (CI and local)

### Changed

- Ship `CHANGELOG.md` in the npm package (`files`); expand README **Releasing** (conventional commits, manual workflow)

## [0.1.3] - 2026-04-03

### Added

- CI (lint, build on push); GitHub Actions **Release** workflow with `release-it`
- ESLint 9 (flat config), Prettier, `typescript-eslint`
- CLI parsing via `node:util` / `parseArgs`; short flags `-u` / `-t` / `-h`; validation of `http(s)` base URL
- HTTP 401 handling: clear JWT cache and retry once
- `CHANGELOG.md` in published npm package; maintainer notes in README (Release workflow, conventional commits)

### Changed

- README: MCP setup for Cursor, VS Code (`servers`), OpenCode (`mcp` + `type: local`), Claude; **Releasing** section
- CI: npm publish removed from default pipeline (publish only via **Release** + `release-it`)

## [0.1.2] - 2026-04-03

### Fixed

- Add shebang for the `testops-mcp-server` CLI binary

### Changed

- OpenCode: document using `TESTOPS_URL` / `TESTOPS_TOKEN` in env in MCP config

## [0.1.0-alpha.2] - 2026-04-03

### Added

- `bin` field in `package.json` for the CLI executable

## [0.1.0] - 2026-04-03

### Added

- Initial **TestOps MCP Server**: tools for projects, test plans, and test cases; API client with JWT; stdio transport
