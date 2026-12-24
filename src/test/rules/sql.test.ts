import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { SqlPrintRule } from '../../rules/sql/SqlPrintRule';
import { SqlTodoRule } from '../../rules/sql/SqlTodoRule';
import { SqlFixmeRule } from '../../rules/sql/SqlFixmeRule';
import { SqlCommentedCodeRule } from '../../rules/sql/SqlCommentedCodeRule';

suite('SQL Rules Test Suite', () => {

	test('SqlPrintRule flags PRINT and ignores a commented one', async () => {

		const document = await createDocument(
			'sql',
			[
				"PRINT 'debug value';",
				"-- PRINT 'ignored';"
			].join('\n')
		);

		const issues = await new SqlPrintRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

	test('SqlTodoRule and SqlFixmeRule flag -- comments', async () => {

		const document = await createDocument(
			'sql',
			[
				'-- TODO: refactor this',
				'-- FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new SqlTodoRule().analyze(document);
		const fixmeIssues = await new SqlFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('SqlCommentedCodeRule flags a commented-out statement but not plain prose', async () => {

		const document = await createDocument(
			'sql',
			[
				'-- SELECT * FROM users WHERE active = 1;',
				'-- Remember to review this query periodically'
			].join('\n')
		);

		const issues = await new SqlCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
