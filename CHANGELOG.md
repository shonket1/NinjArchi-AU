# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.0] - 2026-06-25
### Added
- Comprehensive DTA DSS v2.0 assessment commands mapping exactly to the 10 criteria.
- New standalone `au-privacy.md`, `cps-230.md`, and `buyict.md` commands for specialized Australian regulatory checks.
- End-to-end compatibility verified for Gemini, Claude Code, and Copilot IDE extensions.
- Support for node.js v20+ as baseline.

### Fixed
- Fixed typo in plugin configs `DATA_COMMONS_API_KEY`.
- Repaired Copilot installation path commands.
- Security fail-closed hook logic implemented for the IDE integration server.
- Command injection fix in server by moving from `exec()` to `execFile()`.

## [1.2.0] - 2026-03-12
### Added
- Added Kiro GUI integration specs for autonomous GUI agents.
- Introduced Secret Detection Hook for intercepting credentials.

### Changed
- Refactored `COMMAND_ALIASES` to map commands directly via the Express server instead of relying on legacy adapters.

## [1.1.0] - 2025-11-05
### Added
- Initial Open Core implementations for the `architecture`, `threat-model`, and `document` base commands.
- Showcase App UI with interactive node-based architecture visualizer.

## [1.0.0] - 2025-08-01
### Added
- Initial release of NinjArchi engine.
