import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { SqlRuleRegistry } from '../../rules/registry/SqlRuleRegistry';

export class SqlAnalyzer implements IAnalyzer {

    public readonly language = 'SQL';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = SqlRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
