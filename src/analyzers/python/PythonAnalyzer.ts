import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { PythonRuleRegistry } from '../../rules/registry/PythonRuleRegistry';

export class PythonAnalyzer implements IAnalyzer {

    public readonly language = 'Python';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = PythonRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
