import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { YamlRuleRegistry } from '../../rules/registry/YamlRuleRegistry';

export class YamlAnalyzer implements IAnalyzer {

    public readonly language = 'YAML';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = YamlRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
