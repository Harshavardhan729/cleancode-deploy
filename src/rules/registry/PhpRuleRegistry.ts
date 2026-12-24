import { IRule } from '../interfaces/IRule';
import { PhpEchoRule } from '../php/PhpEchoRule';
import { PhpTodoRule } from '../php/PhpTodoRule';
import { PhpFixmeRule } from '../php/PhpFixmeRule';
import { PhpCommentedCodeRule } from '../php/PhpCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class PhpRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            rules.push(new PhpEchoRule());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new PhpTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new PhpFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new PhpCommentedCodeRule());
        }

        return rules;
    }

}
