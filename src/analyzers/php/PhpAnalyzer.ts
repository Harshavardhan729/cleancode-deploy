import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { PhpRuleRegistry } from '../../rules/registry/PhpRuleRegistry';

export class PhpAnalyzer implements IAnalyzer {

    public readonly language = 'PHP';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = PhpRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
