import * as vscode from 'vscode';

import { IRule } from '../interfaces/IRule';
import { Issue } from '../../models/Issue';
import { IssueSeverity } from '../../models/IssueSeverity';
import { RuleMetadata } from '../../models/RuleMetadata';
import { RuleCategory } from '../../models/RuleCategory';

export abstract class CommentedCodePatternRule implements IRule {

    public abstract readonly id: string;

    public abstract readonly description: string;

    protected abstract readonly commentPrefix: string;

    protected abstract readonly codeIndicators: string[];

    public get metadata(): RuleMetadata {

        return {

            id: this.id,

            title: this.id,

            description: this.description,

            severity: IssueSeverity.Warning,

            category: RuleCategory.Maintainability,

            autoFixSupported: true,

            enabledByDefault: true

        };

    }

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const issues: Issue[] = [];

        const lines = document.getText().split('\n');

        lines.forEach((line, index) => {

            const trimmed = line.trim();

            if (!trimmed.startsWith(this.commentPrefix)) {
                return;
            }

            const comment =
                trimmed.substring(this.commentPrefix.length).trim();

            const looksLikeCode =
                this.codeIndicators.some(
                    indicator =>
                        comment.includes(indicator) ||
                        comment.startsWith(indicator)
                );

            if (!looksLikeCode) {
                return;
            }

            issues.push({

                ruleId: this.id,

                message: 'Commented-out code detected',

                severity: IssueSeverity.Warning,

                file: document.fileName,

                line: index + 1,

                column: 1

            });

        });

        return issues;

    }

}
