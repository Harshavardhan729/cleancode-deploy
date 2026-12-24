import * as assert from 'assert';

import { AnalyzerFactory } from '../../analyzers/factory/AnalyzerFactory';
import { JavaScriptAnalyzer } from '../../analyzers/javascript/JavaScriptAnalyzer';
import { PythonAnalyzer } from '../../analyzers/python/PythonAnalyzer';
import { JavaAnalyzer } from '../../analyzers/java/JavaAnalyzer';
import { CSharpAnalyzer } from '../../analyzers/csharp/CSharpAnalyzer';
import { GoAnalyzer } from '../../analyzers/go/GoAnalyzer';
import { PhpAnalyzer } from '../../analyzers/php/PhpAnalyzer';
import { CppAnalyzer } from '../../analyzers/cpp/CppAnalyzer';
import { CssAnalyzer } from '../../analyzers/css/CssAnalyzer';
import { HtmlAnalyzer } from '../../analyzers/html/HtmlAnalyzer';
import { JsonAnalyzer } from '../../analyzers/json/JsonAnalyzer';
import { YamlAnalyzer } from '../../analyzers/yaml/YamlAnalyzer';
import { XmlAnalyzer } from '../../analyzers/xml/XmlAnalyzer';
import { SqlAnalyzer } from '../../analyzers/sql/SqlAnalyzer';
import { MarkdownAnalyzer } from '../../analyzers/markdown/MarkdownAnalyzer';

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

	test('resolves one analyzer per formatting-only supported language', () => {

		assert.ok(AnalyzerFactory.getAnalyzer('cpp') instanceof CppAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('c') instanceof CppAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('css') instanceof CssAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('scss') instanceof CssAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('html') instanceof HtmlAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('json') instanceof JsonAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('yaml') instanceof YamlAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('xml') instanceof XmlAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('sql') instanceof SqlAnalyzer);
		assert.ok(AnalyzerFactory.getAnalyzer('markdown') instanceof MarkdownAnalyzer);

	});

	test('returns undefined for an unsupported language and for mismatched casing', () => {

		assert.strictEqual(AnalyzerFactory.getAnalyzer('unknown'), undefined);

		// Regression guard: the factory previously used capitalized case labels
		// ('JavaScript') while LanguageDetector emits lowercase ids ('javascript'),
		// so every scan silently found zero issues.
		assert.strictEqual(AnalyzerFactory.getAnalyzer('JavaScript'), undefined);

	});

});
