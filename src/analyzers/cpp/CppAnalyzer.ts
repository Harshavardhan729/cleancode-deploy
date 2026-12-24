import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { CppRuleRegistry } from '../../rules/registry/CppRuleRegistry';

export class CppAnalyzer implements IAnalyzer {

    public readonly language = 'C++';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = CppRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
