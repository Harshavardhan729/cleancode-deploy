import * as vscode from 'vscode';

import { IAnalyzer } from '../interfaces/IAnalyzer';
import { Issue } from '../../models/Issue';
import { RuleEngine } from '../../rules/engine/RuleEngine';
import { XmlRuleRegistry } from '../../rules/registry/XmlRuleRegistry';

export class XmlAnalyzer implements IAnalyzer {

    public readonly language = 'XML';

    public async analyze(
        document: vscode.TextDocument
    ): Promise<Issue[]> {

        const rules = XmlRuleRegistry.getRules();

        return RuleEngine.execute(
            document,
            rules
        );

    }

}
