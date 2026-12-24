# Change Log

All notable changes to the "cleancode-deploy" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [Unreleased]

### Added

- Detection rules and analyzers for Python, Java, C#, Go, and PHP (debug
  print statements, TODO/FIXME comments, commented-out code), matching the
  auto-fixers that already existed for those languages.
- Automated test suite covering the new rules, registries, and the
  analyzer factory.

### Fixed

- `AnalyzerFactory` matched capitalized language labels (`JavaScript`)
  against the lowercase ids VS Code actually reports (`javascript`), so
  JavaScript/TypeScript files were never analyzed during a scan. The
  factory now matches on the lowercase language id consistently.

## 0.0.1

- Initial release: workspace scanning, Issue Explorer, Auto Fix with
  backups, HTML reports, and JavaScript/TypeScript rule coverage.
