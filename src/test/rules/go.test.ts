import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { GoFmtPrintlnRule } from '../../rules/go/GoFmtPrintlnRule';
import { GoTodoRule } from '../../rules/go/GoTodoRule';
import { GoFixmeRule } from '../../rules/go/GoFixmeRule';
import { GoCommentedCodeRule } from '../../rules/go/GoCommentedCodeRule';

suite('Go Rules Test Suite', () => {

	test('GoFmtPrintlnRule flags fmt.Println and ignores a commented one', async () => {

		const document = await createDocument(
			'go',
			[
				'fmt.Println("hello")',
				'// fmt.Println("ignored")'
			].join('\n')
		);

		const issues = await new GoFmtPrintlnRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

	test('GoTodoRule and GoFixmeRule flag // comments', async () => {

		const document = await createDocument(
			'go',
			[
				'// TODO: refactor this',
				'// FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new GoTodoRule().analyze(document);
		const fixmeIssues = await new GoFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('GoCommentedCodeRule flags commented-out code but not prose comments', async () => {

		const document = await createDocument(
			'go',
			[
				'// total := price * quantity',
				'// This explains why the function is structured this way'
			].join('\n')
		);

		const issues = await new GoCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
