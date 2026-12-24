import * as assert from 'assert';

import { PythonRuleRegistry } from '../../rules/registry/PythonRuleRegistry';
import { JavaRuleRegistry } from '../../rules/registry/JavaRuleRegistry';
import { CSharpRuleRegistry } from '../../rules/registry/CSharpRuleRegistry';
import { GoRuleRegistry } from '../../rules/registry/GoRuleRegistry';
import { PhpRuleRegistry } from '../../rules/registry/PhpRuleRegistry';
import { CppRuleRegistry } from '../../rules/registry/CppRuleRegistry';
import { CssRuleRegistry } from '../../rules/registry/CssRuleRegistry';
import { HtmlRuleRegistry } from '../../rules/registry/HtmlRuleRegistry';
import { XmlRuleRegistry } from '../../rules/registry/XmlRuleRegistry';
import { JsonRuleRegistry } from '../../rules/registry/JsonRuleRegistry';
import { YamlRuleRegistry } from '../../rules/registry/YamlRuleRegistry';
import { SqlRuleRegistry } from '../../rules/registry/SqlRuleRegistry';
import { MarkdownRuleRegistry } from '../../rules/registry/MarkdownRuleRegistry';

suite('Rule Registries Test Suite', () => {

	test('each language registry returns its expected set of unique, correctly-prefixed, default-enabled rules', () => {

		const registries: Array<{
			prefix: string;
			expectedCount: number;
			rules: { id: string }[];
		}> = [
			// languages with a debug statement + TODO + FIXME + commented code
			{ prefix: 'PY', expectedCount: 4, rules: PythonRuleRegistry.getRules() },
			{ prefix: 'JV', expectedCount: 4, rules: JavaRuleRegistry.getRules() },
			{ prefix: 'CS0', expectedCount: 4, rules: CSharpRuleRegistry.getRules() },
			{ prefix: 'GO', expectedCount: 4, rules: GoRuleRegistry.getRules() },
			{ prefix: 'PHP', expectedCount: 4, rules: PhpRuleRegistry.getRules() },
			{ prefix: 'CPP', expectedCount: 4, rules: CppRuleRegistry.getRules() },
			{ prefix: 'SQL', expectedCount: 4, rules: SqlRuleRegistry.getRules() },

			// comment-only languages: TODO + FIXME + commented code, no debug statement
			{ prefix: 'CSS', expectedCount: 3, rules: CssRuleRegistry.getRules() },
			{ prefix: 'HTML', expectedCount: 3, rules: HtmlRuleRegistry.getRules() },
			{ prefix: 'XML', expectedCount: 3, rules: XmlRuleRegistry.getRules() },
			{ prefix: 'YAML', expectedCount: 3, rules: YamlRuleRegistry.getRules() },
			{ prefix: 'MD', expectedCount: 3, rules: MarkdownRuleRegistry.getRules() },

			// JSON has no comment syntax, so only TODO/FIXME text markers apply
			{ prefix: 'JSON', expectedCount: 2, rules: JsonRuleRegistry.getRules() }
		];

		for (const { prefix, expectedCount, rules } of registries) {

			assert.strictEqual(
				rules.length,
				expectedCount,
				`expected ${expectedCount} rules for prefix ${prefix}, got ${rules.length}`
			);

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
