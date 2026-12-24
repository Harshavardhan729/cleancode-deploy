import * as assert from 'assert';

import { HtmlReportGenerator } from '../../services/HtmlReportGenerator';
import { ScanStatistics } from '../../models/ScanStatistics';
import { IssueExplorerItem } from '../../models/IssueExplorerItem';
import { IssueSeverity } from '../../models/IssueSeverity';

suite('HtmlReportGenerator Test Suite', () => {

	test('escapes a file path that contains HTML-significant characters', () => {

		// Regression guard: a crafted filename (e.g. from a cloned repo)
		// used to be injected into the exported HTML report unescaped —
		// opening that exported file in a real browser would execute it.
		const statistics: ScanStatistics = {
			totalFiles: 1,
			totalIssues: 1,
			warningCount: 1,
			infoCount: 0,
			errorCount: 0,
			issueDensity: 1,
			healthScore: 80,
			languageCounts: new Map([['javascript', 1]]),
			scanTime: new Date('2026-01-01T00:00:00Z')
		};

		const issues: IssueExplorerItem[] = [
			{
				type: 'file',
				label: '<img src=x onerror=alert(1)>.js (1)',
				children: [
					{
						type: 'issue',
						label: 'JS001 - console.log detected (Line 1)',
						line: 1,
						column: 1,
						severity: IssueSeverity.Warning
					}
				]
			}
		];

		const html = HtmlReportGenerator.generate({
			statistics,
			issues,
			generatedAt: new Date('2026-01-01T00:00:00Z')
		});

		assert.ok(
			!html.includes('<img src=x onerror=alert(1)>'),
			'expected the crafted file name to be HTML-escaped, not injected raw'
		);

		assert.ok(
			html.includes('&lt;img src=x onerror=alert(1)&gt;.js'),
			'expected the escaped form of the file name to appear in the report'
		);

	});

});
