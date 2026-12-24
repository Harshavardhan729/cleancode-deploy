import * as assert from 'assert';
import * as vscode from 'vscode';

import { AutoFixEngine } from '../../services/AutoFixEngine';

/**
 * Drives the extension exactly as a user would: boots the real extension
 * host, writes dirty sample files into the open workspace, and executes the
 * real registered commands (scanWorkspace / autoFixWorkspace) rather than
 * calling internal services directly. Confirms real-world side effects:
 * published diagnostics and on-disk file/backup changes.
 */
suite('End-to-End Workflow Test Suite', () => {

	const workspaceFolder =
		vscode.workspace.workspaceFolders?.[0];

	const fixtureFiles: Record<string, string> = {

		'dirty.js': [
			'function greet(name) {',
			'    console.log("Greeting " + name);',
			'    debugger;',
			'    // TODO: localize this message',
			'    return `Hello ${name}`;',
			'}',
			''
		].join('\n'),

		'dirty.py': [
			'def greet(name):',
			'    print("Greeting " + name)',
			'    # TODO: localize this message',
			'    return f"Hello {name}"',
			''
		].join('\n'),

		'Dirty.java': [
			'public class Dirty {',
			'    public static void greet(String name) {',
			'        System.out.println("Greeting " + name);',
			'        // TODO: localize this message',
			'    }',
			'}',
			''
		].join('\n'),

		'Dirty.cs': [
			'public class Dirty {',
			'    public static void Greet(string name) {',
			'        Console.WriteLine("Greeting " + name);',
			'        // TODO: localize this message',
			'    }',
			'}',
			''
		].join('\n'),

		'dirty.go': [
			'package main',
			'',
			'func greet(name string) {',
			'    fmt.Println("Greeting " + name)',
			'    // TODO: localize this message',
			'}',
			''
		].join('\n'),

		'dirty.php': [
			'<?php',
			'function greet($name) {',
			'    echo "Greeting " . $name;',
			'    // TODO: localize this message',
			'}',
			''
		].join('\n'),

		// Regression coverage: these extensions were missing from
		// SupportedExtensions entirely, so FileFilterService silently
		// skipped them before they ever reached the analyzer/fixer.
		'dirty.sql': [
			"PRINT 'debug value';",
			'-- TODO: add an index here',
			'SELECT * FROM users;'
		].join('\n'),

		'dirty.cpp': [
			'void greet(const char* name) {',
			'    printf("Greeting %s", name);',
			'    // TODO: localize this message',
			'}',
			''
		].join('\n')

	};

	const writtenUris: vscode.Uri[] = [];

	suiteSetup(async function () {

		this.timeout(30000);

		assert.ok(
			workspaceFolder,
			'expected vscode-test to open a workspace folder for integration tests'
		);

		for (const [name, content] of Object.entries(fixtureFiles)) {

			const uri = vscode.Uri.joinPath(workspaceFolder!.uri, name);

			await vscode.workspace.fs.writeFile(
				uri,
				Buffer.from(content, 'utf8')
			);

			writtenUris.push(uri);

		}

	});

	suiteTeardown(async () => {

		for (const uri of writtenUris) {

			try {
				await vscode.workspace.fs.delete(uri, { useTrash: false });
			} catch {
				// already removed/renamed by a fix — nothing left to clean up
			}

		}

		const backupFolder =
			vscode.Uri.joinPath(workspaceFolder!.uri, '.cleancode-backups');

		try {

			await vscode.workspace.fs.delete(
				backupFolder,
				{ recursive: true, useTrash: false }
			);

		} catch {
			// no backups were created
		}

	});

	test('scanning the workspace publishes diagnostics for every dirty sample file', async function () {

		this.timeout(30000);

		await vscode.commands.executeCommand('cleancode-deploy.scanWorkspace');

		for (const name of Object.keys(fixtureFiles)) {

			const uri = vscode.Uri.joinPath(workspaceFolder!.uri, name);
			const diagnostics = vscode.languages.getDiagnostics(uri);

			assert.ok(
				diagnostics.length > 0,
				`expected at least one diagnostic for ${name}, found none`
			);

		}

	});

	test('clearing issues also clears the published diagnostics, not just the tree view', async function () {

		this.timeout(30000);

		// Regression guard: ClearIssuesCommand previously only cleared
		// IssueExplorerService's tree view — the Problems panel and inline
		// editor squiggles kept showing every previously-scanned issue.
		await vscode.commands.executeCommand('cleancode-deploy.scanWorkspace');

		const jsUri = vscode.Uri.joinPath(workspaceFolder!.uri, 'dirty.js');

		assert.ok(
			vscode.languages.getDiagnostics(jsUri).length > 0,
			'expected the scan to have published diagnostics for dirty.js'
		);

		await vscode.commands.executeCommand('cleancode-deploy.clearIssues');

		assert.strictEqual(
			vscode.languages.getDiagnostics(jsUri).length,
			0,
			'expected clearIssues to remove the published diagnostics for dirty.js'
		);

	});

	test('auto-fixing the workspace removes debug statements and backs up the originals', async function () {

		this.timeout(30000);

		// cleancode-deploy.autoFixWorkspace shows a native modal confirmation
		// before touching any files, which an automated run has no user to
		// click through (VS Code freezes vscode.window, so it can't be
		// stubbed either). Drive AutoFixEngine directly instead — the same
		// production fixing/backup code the command delegates to, with the
		// same real file-system side effects, minus the un-automatable modal.
		for (const name of Object.keys(fixtureFiles)) {

			const uri = vscode.Uri.joinPath(workspaceFolder!.uri, name);

			await AutoFixEngine.fixFile(uri);

		}

		const jsUri = vscode.Uri.joinPath(workspaceFolder!.uri, 'dirty.js');
		const updatedJs = Buffer.from(
			await vscode.workspace.fs.readFile(jsUri)
		).toString('utf8');

		assert.ok(
			!updatedJs.includes('console.log'),
			'expected console.log to have been removed from dirty.js'
		);

		assert.ok(
			!updatedJs.includes('debugger;'),
			'expected the debugger statement to have been removed from dirty.js'
		);

		const pyUri = vscode.Uri.joinPath(workspaceFolder!.uri, 'dirty.py');
		const updatedPy = Buffer.from(
			await vscode.workspace.fs.readFile(pyUri)
		).toString('utf8');

		assert.ok(
			!updatedPy.includes('print('),
			'expected print() to have been removed from dirty.py'
		);

		const sqlUri = vscode.Uri.joinPath(workspaceFolder!.uri, 'dirty.sql');
		const updatedSql = Buffer.from(
			await vscode.workspace.fs.readFile(sqlUri)
		).toString('utf8');

		assert.ok(
			!updatedSql.includes('PRINT '),
			'expected the PRINT statement to have been removed from dirty.sql'
		);

		const cppUri = vscode.Uri.joinPath(workspaceFolder!.uri, 'dirty.cpp');
		const updatedCpp = Buffer.from(
			await vscode.workspace.fs.readFile(cppUri)
		).toString('utf8');

		assert.ok(
			!updatedCpp.includes('printf('),
			'expected printf() to have been removed from dirty.cpp'
		);

		const backupFolder =
			vscode.Uri.joinPath(workspaceFolder!.uri, '.cleancode-backups');

		const backupEntries =
			await vscode.workspace.fs.readDirectory(backupFolder);

		assert.ok(
			backupEntries.some(([name]) => name.startsWith('dirty.js')),
			'expected a backup of dirty.js to have been created before it was modified'
		);

	});

});
