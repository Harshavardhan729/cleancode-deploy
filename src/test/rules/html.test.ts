import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { HtmlTodoRule } from '../../rules/html/HtmlTodoRule';
import { HtmlFixmeRule } from '../../rules/html/HtmlFixmeRule';
import { HtmlCommentedCodeRule } from '../../rules/html/HtmlCommentedCodeRule';

suite('HTML Rules Test Suite', () => {

	test('HtmlTodoRule and HtmlFixmeRule flag <!-- --> comments', async () => {

		const document = await createDocument(
			'html',
			[
				'<!-- TODO: refactor this -->',
				'<!-- FIXME: broken on edge case -->'
			].join('\n')
		);

		const todoIssues = await new HtmlTodoRule().analyze(document);
		const fixmeIssues = await new HtmlFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('HtmlCommentedCodeRule flags commented-out markup but not prose', async () => {

		const document = await createDocument(
			'html',
			[
				'<!-- <div class="banner"></div> -->',
				'<!-- This section used to have a banner -->'
			].join('\n')
		);

		const issues = await new HtmlCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
