import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { JsonRuleRegistry } from '../../rules/registry/JsonRuleRegistry';

export class JsonAnalyzer implements IAnalyzer {

    public readonly language = 'JSON';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = JsonRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
