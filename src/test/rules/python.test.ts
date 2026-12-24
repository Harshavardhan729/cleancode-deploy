import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { PythonPrintRule } from '../../rules/python/PythonPrintRule';
import { PythonTodoRule } from '../../rules/python/PythonTodoRule';
import { PythonFixmeRule } from '../../rules/python/PythonFixmeRule';
import { PythonCommentedCodeRule } from '../../rules/python/PythonCommentedCodeRule';

suite('Python Rules Test Suite', () => {

	test('PythonPrintRule flags print() and ignores a hashed-out one', async () => {

		const document = await createDocument(
			'python',
			[
				'print("hello")',
				'# print("ignored")'
			].join('\n')
		);

		const issues = await new PythonPrintRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

	test('PythonTodoRule and PythonFixmeRule flag # comments', async () => {

		const document = await createDocument(
			'python',
			[
				'# TODO: refactor this',
				'# FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new PythonTodoRule().analyze(document);
		const fixmeIssues = await new PythonFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('PythonCommentedCodeRule flags commented-out code but not prose comments', async () => {

		const document = await createDocument(
			'python',
			[
				'# total = price * quantity',
				'# This explains why the function is structured this way'
			].join('\n')
		);

		const issues = await new PythonCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
