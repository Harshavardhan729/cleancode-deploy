import * as assert from 'assert';

import { FileFilterService } from '../../services/FileFilterService';

suite('FileFilterService Test Suite', () => {

	test('supports every extension the new language analyzers/fixers were built for', () => {

		// Regression guard: SupportedExtensions originally had no entries for
		// SQL, Markdown, or C/C++, so WorkspaceScannerService and
		// AutoFixWorkspaceCommand silently skipped those files before they
		// ever reached the (otherwise fully implemented) analyzer/fixer.
		const expectedSupportedPaths = [
			'query.sql',
			'notes.md',
			'main.cpp',
			'legacy.c',
			'header.h',
			'header.hpp'
		];

		for (const path of expectedSupportedPaths) {

			assert.ok(
				FileFilterService.isSupported(path),
				`expected ${path} to be treated as a supported file`
			);

		}

	});

	test('still excludes backup files regardless of extension', () => {

		assert.strictEqual(
			FileFilterService.isSupported('/workspace/.cleancode-backups/dirty.js.cleancode-backup'),
			false
		);

	});

});
