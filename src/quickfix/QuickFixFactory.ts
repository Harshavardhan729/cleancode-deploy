import * as vscode from 'vscode';
import { RuleCatalogService } from '../services/RuleCatalogService';

export class QuickFixFactory {

    public static create(
        document: vscode.TextDocument,
        diagnostic: vscode.Diagnostic
    ): vscode.CodeAction | undefined {

        if (typeof diagnostic.code !== 'string') {
            return undefined;
        }

        const rule = RuleCatalogService.getAllMetadata().find(
            metadata => metadata.id === diagnostic.code
        );

        if (!rule) {
            return undefined;
        }

        return this.createDeleteLineFix(
            document,
            diagnostic,
            `Remove: ${rule.title}`
        );

    }

    private static createDeleteLineFix(
        document: vscode.TextDocument,
        diagnostic: vscode.Diagnostic,
        title: string
    ): vscode.CodeAction {

        const action = new vscode.CodeAction(
            title,
            vscode.CodeActionKind.QuickFix
        );

        action.diagnostics = [diagnostic];

        const edit = new vscode.WorkspaceEdit();

        const line = document.lineAt(
            diagnostic.range.start.line
        );

        edit.delete(
            document.uri,
            line.rangeIncludingLineBreak
        );

        action.edit = edit;

        return action;
    }

}
