import * as assert from 'assert';

import { AnalyzerFactory } from '../../analyzers/factory/AnalyzerFactory';
import { JavaScriptAnalyzer } from '../../analyzers/javascript/JavaScriptAnalyzer';
import { PythonAnalyzer } from '../../analyzers/python/PythonAnalyzer';
import { JavaAnalyzer } from '../../analyzers/java/JavaAnalyzer';
import { CSharpAnalyzer } from '../../analyzers/csharp/CSharpAnalyzer';
import { GoAnalyzer } from '../../analyzers/go/GoAnalyzer';
import { PhpAnalyzer } from '../../analyzers/php/PhpAnalyzer';

suite('AnalyzerFactory Test Suite', () => {

	test('resolves the JavaScript analyzer for lowercase languageId variants', () => {

		assert.ok(AnalyzerFactory.getAnalyzer('javascript') instanceof JavaScriptAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('typescript') instanceof JavaScriptAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('javascriptreact') instanceof JavaScriptAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('typescriptreact') instanceof JavaScriptAnalyzer);

	});

	test('resolves one analyzer per newly supported language', () => {

		assert.ok(AnalyzerFactory.getAnalyzer('python') instanceof PythonAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('java') instanceof JavaAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('csharp') instanceof CSharpAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('go') instanceof GoAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('php') instanceof PhpAnalyzer);

	});

	test('returns undefined for an unsupported language and for mismatched casing', () => {

		assert.strictEqual(AnalyzerFactory.getAnalyzer('unknown'), undefined);

		// Regression guard: the factory previously used capitalized case labels
		// ('JavaScript') while LanguageDetector emits lowercase ids ('javascript'),
		// so every scan silently found zero issues.
		assert.strictEqual(AnalyzerFactory.getAnalyzer('JavaScript'), undefined);

	});

});
