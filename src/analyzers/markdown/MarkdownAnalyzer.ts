import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { MarkdownRuleRegistry } from '../../rules/registry/MarkdownRuleRegistry';

export class MarkdownAnalyzer implements IAnalyzer {

    public readonly language = 'Markdown';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = MarkdownRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
