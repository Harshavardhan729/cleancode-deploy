import { IAutoFixer } from '../interfaces/IAutoFixer';
import { SqlPrintFixer } from '../sql/SqlPrintFixer';
import { SqlTodoFixer } from '../sql/SqlTodoFixer';
import { SqlFixmeFixer } from '../sql/SqlFixmeFixer';
import { SqlCommentedCodeFixer } from '../sql/SqlCommentedCodeFixer';
import { ConfigurationService } from '../../services/ConfigurationService';

export class SqlAutoFixRegistry {

    public static getFixers(): IAutoFixer[] {

        const fixers: IAutoFixer[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            fixers.push(new SqlPrintFixer());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            fixers.push(new SqlTodoFixer());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            fixers.push(new SqlFixmeFixer());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            fixers.push(new SqlCommentedCodeFixer());
        }

        return fixers;

    }

}
