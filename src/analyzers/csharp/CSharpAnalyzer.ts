import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { CSharpRuleRegistry } from '../../rules/registry/CSharpRuleRegistry';

export class CSharpAnalyzer implements IAnalyzer {

    public readonly language = 'C#';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = CSharpRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
