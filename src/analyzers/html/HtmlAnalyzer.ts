import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { HtmlRuleRegistry } from '../../rules/registry/HtmlRuleRegistry';

export class HtmlAnalyzer implements IAnalyzer {

    public readonly language = 'HTML';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = HtmlRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
