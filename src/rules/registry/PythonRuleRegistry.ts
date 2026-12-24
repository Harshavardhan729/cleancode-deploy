import { IRule } from '../interfaces/IRule';
import { PythonPrintRule } from '../python/PythonPrintRule';
import { PythonTodoRule } from '../python/PythonTodoRule';
import { PythonFixmeRule } from '../python/PythonFixmeRule';
import { PythonCommentedCodeRule } from '../python/PythonCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class PythonRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            rules.push(new PythonPrintRule());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new PythonTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new PythonFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new PythonCommentedCodeRule());
        }

        return rules;
    }

}
