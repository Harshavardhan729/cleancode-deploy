import { IRule } from '../interfaces/IRule';
import { XmlTodoRule } from '../xml/XmlTodoRule';
import { XmlFixmeRule } from '../xml/XmlFixmeRule';
import { XmlCommentedCodeRule } from '../xml/XmlCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class XmlRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new XmlTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new XmlFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new XmlCommentedCodeRule());
        }

        return rules;
    }

}
