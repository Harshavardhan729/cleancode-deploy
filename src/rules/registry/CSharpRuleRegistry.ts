import { IRule } from '../interfaces/IRule';
import { CSharpConsoleWriteLineRule } from '../csharp/CSharpConsoleWriteLineRule';
import { CSharpTodoRule } from '../csharp/CSharpTodoRule';
import { CSharpFixmeRule } from '../csharp/CSharpFixmeRule';
import { CSharpCommentedCodeRule } from '../csharp/CSharpCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class CSharpRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            rules.push(new CSharpConsoleWriteLineRule());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new CSharpTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new CSharpFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new CSharpCommentedCodeRule());
        }

        return rules;
    }

}
