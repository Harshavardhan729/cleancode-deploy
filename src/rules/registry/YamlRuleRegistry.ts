import { IRule } from '../interfaces/IRule';
import { YamlTodoRule } from '../yaml/YamlTodoRule';
import { YamlFixmeRule } from '../yaml/YamlFixmeRule';
import { YamlCommentedCodeRule } from '../yaml/YamlCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class YamlRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new YamlTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new YamlFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new YamlCommentedCodeRule());
        }

        return rules;
    }

}
