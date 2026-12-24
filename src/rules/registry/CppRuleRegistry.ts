import { IRule } from '../interfaces/IRule';
import { CppPrintfRule } from '../cpp/CppPrintfRule';
import { CppTodoRule } from '../cpp/CppTodoRule';
import { CppFixmeRule } from '../cpp/CppFixmeRule';
import { CppCommentedCodeRule } from '../cpp/CppCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class CppRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            rules.push(new CppPrintfRule());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new CppTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new CppFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new CppCommentedCodeRule());
        }

        return rules;
    }

}
