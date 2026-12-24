import { IRule } from '../rules/interfaces/IRule';
import { RuleMetadata } from '../models/RuleMetadata';

import { JavaScriptRuleRegistry } from '../rules/registry/JavaScriptRuleRegistry';
import { PythonRuleRegistry } from '../rules/registry/PythonRuleRegistry';
import { JavaRuleRegistry } from '../rules/registry/JavaRuleRegistry';
import { CSharpRuleRegistry } from '../rules/registry/CSharpRuleRegistry';
import { GoRuleRegistry } from '../rules/registry/GoRuleRegistry';
import { PhpRuleRegistry } from '../rules/registry/PhpRuleRegistry';
import { CppRuleRegistry } from '../rules/registry/CppRuleRegistry';
import { CssRuleRegistry } from '../rules/registry/CssRuleRegistry';
import { HtmlRuleRegistry } from '../rules/registry/HtmlRuleRegistry';
import { XmlRuleRegistry } from '../rules/registry/XmlRuleRegistry';
import { JsonRuleRegistry } from '../rules/registry/JsonRuleRegistry';
import { YamlRuleRegistry } from '../rules/registry/YamlRuleRegistry';
import { SqlRuleRegistry } from '../rules/registry/SqlRuleRegistry';
import { MarkdownRuleRegistry } from '../rules/registry/MarkdownRuleRegistry';

export class RuleCatalogService {

    public static getAllRules(): IRule[] {

        return [
            ...JavaScriptRuleRegistry.getRules(),
            ...PythonRuleRegistry.getRules(),
            ...JavaRuleRegistry.getRules(),
            ...CSharpRuleRegistry.getRules(),
            ...GoRuleRegistry.getRules(),
            ...PhpRuleRegistry.getRules(),
            ...CppRuleRegistry.getRules(),
            ...CssRuleRegistry.getRules(),
            ...HtmlRuleRegistry.getRules(),
            ...XmlRuleRegistry.getRules(),
            ...JsonRuleRegistry.getRules(),
            ...YamlRuleRegistry.getRules(),
            ...SqlRuleRegistry.getRules(),
            ...MarkdownRuleRegistry.getRules()
        ];

    }

    public static getAllMetadata(): RuleMetadata[] {

        return this.getAllRules().map(
            rule => rule.metadata
        );

    }

}
