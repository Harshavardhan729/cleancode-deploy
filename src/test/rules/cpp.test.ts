import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { CppPrintfRule } from '../../rules/cpp/CppPrintfRule';
import { CppTodoRule } from '../../rules/cpp/CppTodoRule';
import { CppFixmeRule } from '../../rules/cpp/CppFixmeRule';
import { CppCommentedCodeRule } from '../../rules/cpp/CppCommentedCodeRule';

suite('C/C++ Rules Test Suite', () => {

	test('CppPrintfRule flags printf and ignores a commented one', async () => {

		const document = await createDocument(
			'cpp',
			[
				'printf("value: %d", value);',
				'// printf("ignored");'
			].join('\n')
		);

		const issues = await new CppPrintfRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

	test('CppTodoRule and CppFixmeRule flag // comments', async () => {

		const document = await createDocument(
			'cpp',
			[
				'// TODO: refactor this',
				'// FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new CppTodoRule().analyze(document);
		const fixmeIssues = await new CppFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('CppCommentedCodeRule flags commented-out code but not prose comments', async () => {

		const document = await createDocument(
			'cpp',
			[
				'// int total = price * quantity;',
				'// This explains why the logic is structured this way'
			].join('\n')
		);

		const issues = await new CppCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
