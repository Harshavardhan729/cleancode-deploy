import { IRule } from '../interfaces/IRule';
import { MarkdownTodoRule } from '../markdown/MarkdownTodoRule';
import { MarkdownFixmeRule } from '../markdown/MarkdownFixmeRule';
import { MarkdownCommentedCodeRule } from '../markdown/MarkdownCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class MarkdownRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new MarkdownTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new MarkdownFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new MarkdownCommentedCodeRule());
        }

        return rules;
    }

}
