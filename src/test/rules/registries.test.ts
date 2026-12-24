import * as assert from 'assert';

import { PythonRuleRegistry } from '../../rules/registry/PythonRuleRegistry';
import { JavaRuleRegistry } from '../../rules/registry/JavaRuleRegistry';
import { CSharpRuleRegistry } from '../../rules/registry/CSharpRuleRegistry';
import { GoRuleRegistry } from '../../rules/registry/GoRuleRegistry';
import { PhpRuleRegistry } from '../../rules/registry/PhpRuleRegistry';

suite('Rule Registries Test Suite', () => {

	test('each new language registry returns its four default-enabled rules', () => {

		const registries: Array<{ prefix: string; rules: { id: string }[] }> = [
			{ prefix: 'PY', rules: PythonRuleRegistry.getRules() },
			{ prefix: 'JV', rules: JavaRuleRegistry.getRules() },
			{ prefix: 'CS', rules: CSharpRuleRegistry.getRules() },
			{ prefix: 'GO', rules: GoRuleRegistry.getRules() },
			{ prefix: 'PHP', rules: PhpRuleRegistry.getRules() }
		];

		for (const { prefix, rules } of registries) {

			assert.strictEqual(rules.length, 4);

			for (const rule of rules) {
				assert.ok(
					rule.id.startsWith(prefix),
					`expected rule id ${rule.id} to start with ${prefix}`
				);
			}

			const uniqueIds = new Set(rules.map(rule => rule.id));
			assert.strictEqual(uniqueIds.size, rules.length);

		}

	});

});
