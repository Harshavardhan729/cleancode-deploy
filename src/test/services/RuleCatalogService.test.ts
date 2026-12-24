import * as assert from 'assert';

import { RuleCatalogService } from '../../services/RuleCatalogService';

suite('RuleCatalogService Test Suite', () => {

	test('aggregates rules from every language registry, not just JavaScript', () => {

		// Regression guard: RuleCatalogService originally only returned
		// JavaScriptRuleRegistry's rules, so "List Rules" and the scan's
		// logged rule catalog silently ignored every other language added
		// since.
		const rules = RuleCatalogService.getAllRules();

		const expectedPrefixes = [
			'JS', 'PY', 'JV', 'CS0', 'GO', 'PHP', 'CPP',
			'CSS', 'HTML', 'XML', 'JSON', 'YAML', 'SQL', 'MD'
		];

		for (const prefix of expectedPrefixes) {

			assert.ok(
				rules.some(rule => rule.id.startsWith(prefix)),
				`expected at least one rule with id prefix ${prefix}`
			);

		}

		const uniqueIds = new Set(rules.map(rule => rule.id));

		assert.strictEqual(
			uniqueIds.size,
			rules.length,
			'expected every aggregated rule id to be unique'
		);

	});

	test('getAllMetadata mirrors getAllRules one-to-one', () => {

		const rules = RuleCatalogService.getAllRules();
		const metadata = RuleCatalogService.getAllMetadata();

		assert.strictEqual(metadata.length, rules.length);

		assert.deepStrictEqual(
			metadata.map(entry => entry.id),
			rules.map(rule => rule.id)
		);

	});

});
