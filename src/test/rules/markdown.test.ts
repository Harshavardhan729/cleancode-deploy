import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { MarkdownTodoRule } from '../../rules/markdown/MarkdownTodoRule';
import { MarkdownFixmeRule } from '../../rules/markdown/MarkdownFixmeRule';
import { MarkdownCommentedCodeRule } from '../../rules/markdown/MarkdownCommentedCodeRule';

suite('Markdown Rules Test Suite', () => {

	test('MarkdownTodoRule and MarkdownFixmeRule flag TODO/FIXME markers', async () => {

		const document = await createDocument(
			'markdown',
			[
				'<!-- TODO: refactor this section -->',
				'<!-- FIXME: broken example below -->'
			].join('\n')
		);

		const todoIssues = await new MarkdownTodoRule().analyze(document);
		const fixmeIssues = await new MarkdownFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('MarkdownCommentedCodeRule flags commented-out markup but not prose', async () => {

		const document = await createDocument(
			'markdown',
			[
				'<!-- <img src="diagram.png"/> -->',
				'<!-- This used to have a diagram -->'
			].join('\n')
		);

		const issues = await new MarkdownCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
