import { IRule } from '../interfaces/IRule';
import { HtmlTodoRule } from '../html/HtmlTodoRule';
import { HtmlFixmeRule } from '../html/HtmlFixmeRule';
import { HtmlCommentedCodeRule } from '../html/HtmlCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class HtmlRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new HtmlTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new HtmlFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new HtmlCommentedCodeRule());
        }

        return rules;
    }

}
