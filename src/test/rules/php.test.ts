import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { PhpEchoRule } from '../../rules/php/PhpEchoRule';
import { PhpTodoRule } from '../../rules/php/PhpTodoRule';
import { PhpFixmeRule } from '../../rules/php/PhpFixmeRule';
import { PhpCommentedCodeRule } from '../../rules/php/PhpCommentedCodeRule';

suite('PHP Rules Test Suite', () => {

	test('PhpEchoRule flags echo and ignores a commented one', async () => {

		const document = await createDocument(
			'php',
			[
				'echo "hello";',
				'// echo "ignored";'
			].join('\n')
		);

		const issues = await new PhpEchoRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

	test('PhpTodoRule and PhpFixmeRule flag // comments', async () => {

		const document = await createDocument(
			'php',
			[
				'// TODO: refactor this',
				'// FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new PhpTodoRule().analyze(document);
		const fixmeIssues = await new PhpFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('PhpCommentedCodeRule flags commented-out code but not prose comments', async () => {

		const document = await createDocument(
			'php',
			[
				'// $total = $price * $quantity;',
				'// This explains why the logic is structured this way'
			].join('\n')
		);

		const issues = await new PhpCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
