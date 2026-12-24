import * as assert from 'assert';
import * as vscode from 'vscode';

import { createDocument } from '../helpers/createDocument';
import { QuickFixFactory } from '../../quickfix/QuickFixFactory';

suite('QuickFixFactory Test Suite', () => {

	test('offers a delete-line quick fix for a rule from any language, not just JavaScript', async () => {

		// Regression guard: QuickFixFactory previously switched only on
		// JS001-JS006, so the lightbulb quick fix never appeared for any
		// of the other now-supported languages.
		const document = await createDocument('python', 'print("debug")\n');

		const diagnostic = new vscode.Diagnostic(
			new vscode.Range(0, 0, 0, 5),
			'print() detected',
			vscode.DiagnosticSeverity.Warning
		);

		diagnostic.code = 'PY001';

		const action = QuickFixFactory.create(document, diagnostic);

		assert.ok(action, 'expected a quick fix action for a known rule id');
		assert.ok(action.edit, 'expected the quick fix to carry a workspace edit');
		assert.ok(
			action.title.includes('Print Statement'),
			`expected the quick fix title to reference the rule's title, got "${action.title}"`
		);

	});

	test('returns undefined for a diagnostic from an unrelated source', async () => {

		const document = await createDocument('python', 'print("debug")\n');

		const diagnostic = new vscode.Diagnostic(
			new vscode.Range(0, 0, 0, 5),
			'unrelated lint warning',
			vscode.DiagnosticSeverity.Warning
		);

		diagnostic.code = 'SOME-OTHER-LINTER-RULE';

		const action = QuickFixFactory.create(document, diagnostic);

		assert.strictEqual(action, undefined);

	});

});
