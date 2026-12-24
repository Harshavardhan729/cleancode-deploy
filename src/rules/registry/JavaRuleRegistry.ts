import { IRule } from '../interfaces/IRule';
import { JavaSystemOutPrintlnRule } from '../java/JavaSystemOutPrintlnRule';
import { JavaTodoRule } from '../java/JavaTodoRule';
import { JavaFixmeRule } from '../java/JavaFixmeRule';
import { JavaCommentedCodeRule } from '../java/JavaCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class JavaRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            rules.push(new JavaSystemOutPrintlnRule());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new JavaTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new JavaFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new JavaCommentedCodeRule());
        }

        return rules;
    }

}
