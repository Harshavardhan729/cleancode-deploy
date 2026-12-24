import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { CSharpConsoleWriteLineRule } from '../../rules/csharp/CSharpConsoleWriteLineRule';
import { CSharpTodoRule } from '../../rules/csharp/CSharpTodoRule';
import { CSharpFixmeRule } from '../../rules/csharp/CSharpFixmeRule';
import { CSharpCommentedCodeRule } from '../../rules/csharp/CSharpCommentedCodeRule';

suite('C# Rules Test Suite', () => {

	test('CSharpConsoleWriteLineRule flags Console.WriteLine and ignores a commented one', async () => {

		const document = await createDocument(
			'csharp',
			[
				'Console.WriteLine("hello");',
				'// Console.WriteLine("ignored");'
			].join('\n')
		);

		const issues = await new CSharpConsoleWriteLineRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

	test('CSharpTodoRule and CSharpFixmeRule flag // comments', async () => {

		const document = await createDocument(
			'csharp',
			[
				'// TODO: refactor this',
				'// FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new CSharpTodoRule().analyze(document);
		const fixmeIssues = await new CSharpFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('CSharpCommentedCodeRule flags commented-out code but not prose comments', async () => {

		const document = await createDocument(
			'csharp',
			[
				'// var total = price * quantity;',
				'// This explains why the method is structured this way'
			].join('\n')
		);

		const issues = await new CSharpCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
