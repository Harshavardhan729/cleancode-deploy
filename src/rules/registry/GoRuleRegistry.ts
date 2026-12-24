import { IRule } from '../interfaces/IRule';
import { GoFmtPrintlnRule } from '../go/GoFmtPrintlnRule';
import { GoTodoRule } from '../go/GoTodoRule';
import { GoFixmeRule } from '../go/GoFixmeRule';
import { GoCommentedCodeRule } from '../go/GoCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class GoRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            rules.push(new GoFmtPrintlnRule());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new GoTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new GoFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new GoCommentedCodeRule());
        }

        return rules;
    }

}
