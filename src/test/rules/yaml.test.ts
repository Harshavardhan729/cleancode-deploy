import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { YamlTodoRule } from '../../rules/yaml/YamlTodoRule';
import { YamlFixmeRule } from '../../rules/yaml/YamlFixmeRule';
import { YamlCommentedCodeRule } from '../../rules/yaml/YamlCommentedCodeRule';

suite('YAML Rules Test Suite', () => {

	test('YamlTodoRule and YamlFixmeRule flag # comments', async () => {

		const document = await createDocument(
			'yaml',
			[
				'# TODO: refactor this',
				'# FIXME: broken on edge case'
			].join('\n')
		);

		const todoIssues = await new YamlTodoRule().analyze(document);
		const fixmeIssues = await new YamlFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

	test('YamlCommentedCodeRule flags a commented-out entry but not plain prose', async () => {

		const document = await createDocument(
			'yaml',
			[
				'# replicas: 3',
				'# Remember to review this file periodically'
			].join('\n')
		);

		const issues = await new YamlCommentedCodeRule().analyze(document);

		assert.strictEqual(issues.length, 1);
		assert.strictEqual(issues[0].line, 1);

	});

});
