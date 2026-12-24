import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { GoRuleRegistry } from '../../rules/registry/GoRuleRegistry';

export class GoAnalyzer implements IAnalyzer {

    public readonly language = 'Go';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = GoRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
