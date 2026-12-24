import * as assert from 'assert';

import { HtmlEscape } from '../../utils/HtmlEscape';

suite('HtmlEscape Test Suite', () => {

	test('escapes all five HTML-significant characters', () => {

		const escaped = HtmlEscape.escape(
			`<script>alert('x')</script> & "quoted"`
		);

		assert.strictEqual(
			escaped,
			'&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt; &amp; &quot;quoted&quot;'
		);

	});

	test('leaves plain text untouched', () => {

		assert.strictEqual(
			HtmlEscape.escape('src/components/Button.tsx'),
			'src/components/Button.tsx'
		);

	});

});
