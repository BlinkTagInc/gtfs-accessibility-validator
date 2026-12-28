# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.4] - 2026-12-28

### Changed

- Keep partial wheelchair information coverage distinct from 0% and 100%

### Updated

- Dependency updates

## [1.0.3] - 2026-12-14

### Changed

- Use pnpm for the prepack build and release test tarball. The test still installs the tarball with npm.
- Run CI on pull requests and pushes to main.

### Updated

- Dependency updates

## [1.0.2] - 2026-12-03

### Updated

- Dependency updates

## [1.0.1] - 2026-11-22

### Changed

- Require Node.js 24.22.3 or later.
- Update node-GTFS to 5.0.0-beta.2 and refresh development dependencies.

## [1.0.0] - 2026-11-11

### Changed

- Prepare 1.0: adopt node-GTFS v5 nested configuration, named `validateAccessibility` API, and source-scoped results.
- Replace legacy flags with `--input`, `--url`, `--database`, `--source-id`, and `--from-database`; add JSON config and output.
- Use structured reporting, silent library calls, stderr diagnostics, and documented CLI exit codes.
- Import complete schedules by default; support v5 database clients and import policies.
- Restructure source, tests, build, package exports, and release tooling; add CI and configuration documentation.

### Fixed

- Reject invalid wheelchair values as accessibility information.
- Treat empty trip/stop denominators as not applicable and ignore blank TTS names.
- Apply GTFS default colors before checking contrast; reject malformed colors.
- Reject missing database sources and unknown/legacy configuration instead of generating misleading reports.

## [0.4.0] - 2026-11-10

### Updated

- Update node-gtfs to v5
- Dependency Updates

## [0.3.8] - 2026-08-23

### Updated

- Dependency Updates

## [0.3.7] - 2026-06-18

### Updated

- Dependency Updates
- Swict to tsdown

## [0.3.6] - 2026-04-04

### Updated

- Dependency Updates

## [0.3.5] - 2026-01-21

### Updated

- Dependency Updates

## [0.3.4] - 2025-11-19

### Updated

- Dependency Updates

### Fixed

- Fix for specifying GTFS via `gtfsPath` command line argument.

## [0.3.3] - 2025-08-12

### Updated

- Dependency Updates

## [0.3.2] - 2025-04-29

### Updated

- Update GTFS exclude list
- Dependency Updates

## [0.3.1] - 2025-04-22

### Updated

- Dependency Updates

## [0.3.0] - 2025-03-04

### Updated

- Dependency Updates

### Fixed

- Fixed stop count to exclude stops where location_type is not missing, 0 or 1

## [0.2.8] - 2025-02-25

### Updated

- Dependency Updates

## [0.2.7] - 2025-02-22

### Fixed

- Fixed validity definition for stops and trips. Consider wheelchair_accessible = 0 and wheelchair_boarding = 0 as missing

### Updated

- Dependency Updates

## [0.2.6] - 2024-11-18

### Updated

- Dependency Updates

## [0.2.5] - 2024-09-23

### Updated

- Dependency Updates

## [0.2.4] - 2024-08-21

### Updated

- Dependency Updates

## [0.2.3] - 2024-08-08

### Updated

- Add stat ids

## [0.2.2] - 2024-08-08

### Updated

- Config types
- Dependency updates

## [0.2.1] - 2024-07-12

### Updated

- Skip importing unneeded files

### Added

- Agency and feed info to output

## [0.2.0] - 2024-07-12

### Updated

- Dependency updates
- Readme updates
- Output format updates

## [0.1.3] - 2024-06-20

### Updated

- Improved Logging
- Example output in README
- Dependency updates

## [0.1.2] - 2024-06-18

### Updated

- Typescript

## [0.1.1] - 2024-06-18

### Added

- Add CHANGELOG.md

## [0.1.0]

### Changed

- Initial Commit
