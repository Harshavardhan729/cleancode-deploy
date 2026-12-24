import * as vscode from 'vscode';

export async function createDocument(
	language: string,
	content: string
): Promise<vscode.TextDocument> {

	return vscode.workspace.openTextDocument({
		language,
		content
	});

}
