import { IRule } from '../interfaces/IRule';
import { SqlPrintRule } from '../sql/SqlPrintRule';
import { SqlTodoRule } from '../sql/SqlTodoRule';
import { SqlFixmeRule } from '../sql/SqlFixmeRule';
import { SqlCommentedCodeRule } from '../sql/SqlCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class SqlRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            rules.push(new SqlPrintRule());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new SqlTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new SqlFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new SqlCommentedCodeRule());
        }

        return rules;
    }

}
