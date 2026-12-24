import * as assert from 'assert';

import { createDocument } from '../helpers/createDocument';
import { JsonTodoRule } from '../../rules/json/JsonTodoRule';
import { JsonFixmeRule } from '../../rules/json/JsonFixmeRule';

suite('JSON Rules Test Suite', () => {

	test('JsonTodoRule and JsonFixmeRule flag TODO/FIXME markers', async () => {

		const document = await createDocument(
			'json',
			[
				'{',
				'    "note": "TODO revisit this default",',
				'    "warning": "FIXME this breaks on null"',
				'}'
			].join('\n')
		);

		const todoIssues = await new JsonTodoRule().analyze(document);
		const fixmeIssues = await new JsonFixmeRule().analyze(document);

		assert.strictEqual(todoIssues.length, 1);
		assert.strictEqual(fixmeIssues.length, 1);

	});

});
