import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { ConsoleLogRule } from '../../rules/javascript/ConsoleLogRule';
import { DebuggerRule } from '../../rules/javascript/DebuggerRule';
import { AlertRule } from '../../rules/javascript/AlertRule';
import { TodoRule } from '../../rules/javascript/TodoRule';
import { FixmeRule } from '../../rules/javascript/FixmeRule';
import { CommentedCodeRule } from '../../rules/javascript/CommentedCodeRule';

suite('JavaScript Rules Test Suite', () => {

	test('ConsoleLogRule flags console.log and ignores commented-out ones', async () => {

		const document = await createDocument(
			'javascript',
			[
				'console.log("hello");',
				'// console.log("ignored");'
			].join('\n')
		);

		const issues = await new ConsoleLogRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

	test('DebuggerRule flags debugger statements', async () => {

		const document = await createDocument('javascript', 'debugger;');

		const issues = await new DebuggerRule().analyze(document);

		assert.strictEqual(issues.length, 1);

	});

	test('AlertRule flags alert() calls', async () => {

		const document = await createDocument('javascript', 'alert("hi");');

		const issues = await new AlertRule().analyze(document);

		assert.strictEqual(issues.length, 1);

	});

	test('TodoRule and FixmeRule flag comments even though they start with //', async () => {

		const document = await createDocument(
			'javascript',
			[
				'// TODO: refactor this',
				'// FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new TodoRule().analyze(document);
		const fixmeIssues = await new FixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('CommentedCodeRule flags commented-out code but not prose comments', async () => {

		const document = await createDocument(
			'javascript',
			[
				'// const total = price * quantity;',
				'// This explains why the function is structured this way'
			].join('\n')
		);

		const issues = await new CommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
