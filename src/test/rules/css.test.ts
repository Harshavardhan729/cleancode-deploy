import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { CssTodoRule } from '../../rules/css/CssTodoRule';
import { CssFixmeRule } from '../../rules/css/CssFixmeRule';
import { CssCommentedCodeRule } from '../../rules/css/CssCommentedCodeRule';

suite('CSS Rules Test Suite', () => {

	test('CssTodoRule and CssFixmeRule flag /* */ comments', async () => {

		const document = await createDocument(
			'css',
			[
				'/* TODO: refactor this */',
				'/* FIXME: broken on edge case */'
			].join('\n')
		);

		const todoIssues = await new CssTodoRule().analyze(document);
		const fixmeIssues = await new CssFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('CssCommentedCodeRule flags a commented-out declaration but not prose', async () => {

		const document = await createDocument(
			'css',
			[
				'/* color: red; */',
				'/* This explains the layout choice */'
			].join('\n')
		);

		const issues = await new CssCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
