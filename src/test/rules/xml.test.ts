import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { XmlTodoRule } from '../../rules/xml/XmlTodoRule';
import { XmlFixmeRule } from '../../rules/xml/XmlFixmeRule';
import { XmlCommentedCodeRule } from '../../rules/xml/XmlCommentedCodeRule';

suite('XML Rules Test Suite', () => {

	test('XmlTodoRule and XmlFixmeRule flag <!-- --> comments', async () => {

		const document = await createDocument(
			'xml',
			[
				'<!-- TODO: refactor this -->',
				'<!-- FIXME: broken on edge case -->'
			].join('\n')
		);

		const todoIssues = await new XmlTodoRule().analyze(document);
		const fixmeIssues = await new XmlFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('XmlCommentedCodeRule flags commented-out markup but not prose', async () => {

		const document = await createDocument(
			'xml',
			[
				'<!-- <entry id="1"></entry> -->',
				'<!-- This entry was deprecated -->'
			].join('\n')
		);

		const issues = await new XmlCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
