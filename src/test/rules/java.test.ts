import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { JavaSystemOutPrintlnRule } from '../../rules/java/JavaSystemOutPrintlnRule';
import { JavaTodoRule } from '../../rules/java/JavaTodoRule';
import { JavaFixmeRule } from '../../rules/java/JavaFixmeRule';
import { JavaCommentedCodeRule } from '../../rules/java/JavaCommentedCodeRule';

suite('Java Rules Test Suite', () => {

	test('JavaSystemOutPrintlnRule flags System.out.println and ignores a commented one', async () => {

		const document = await createDocument(
			'java',
			[
				'System.out.println("hello");',
				'// System.out.println("ignored");'
			].join('\n')
		);

		const issues = await new JavaSystemOutPrintlnRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

	test('JavaTodoRule and JavaFixmeRule flag // comments', async () => {

		const document = await createDocument(
			'java',
			[
				'// TODO: refactor this',
				'// FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new JavaTodoRule().analyze(document);
		const fixmeIssues = await new JavaFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('JavaCommentedCodeRule flags commented-out code but not prose comments', async () => {

		const document = await createDocument(
			'java',
			[
				'// int total = price * quantity;',
				'// This explains why the method is structured this way'
			].join('\n')
		);

		const issues = await new JavaCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
