import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { CssRuleRegistry } from '../../rules/registry/CssRuleRegistry';

export class CssAnalyzer implements IAnalyzer {

    public readonly language = 'CSS';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = CssRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
