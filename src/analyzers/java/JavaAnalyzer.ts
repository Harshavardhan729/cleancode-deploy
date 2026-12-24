import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { JavaRuleRegistry } from '../../rules/registry/JavaRuleRegistry';

export class JavaAnalyzer implements IAnalyzer {

    public readonly language = 'Java';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = JavaRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
