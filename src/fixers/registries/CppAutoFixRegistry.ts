import { IAutoFixer } from '../interfaces/IAutoFixer';
import { CppPrintfFixer } from '../cpp/CppPrintfFixer';
import { CppTodoFixer } from '../cpp/CppTodoFixer';
import { CppFixmeFixer } from '../cpp/CppFixmeFixer';
import { CppCommentedCodeFixer } from '../cpp/CppCommentedCodeFixer';
import { ConfigurationService } from '../../services/ConfigurationService';

export class CppAutoFixRegistry {

    public static getFixers(): IAutoFixer[] {

        const fixers: IAutoFixer[] = [];

        if (ConfigurationService.isRuleEnabled('consoleLog')) {
            fixers.push(new CppPrintfFixer());
        }

        if (ConfigurationService.isRuleEnabled('todo')) {
            fixers.push(new CppTodoFixer());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            fixers.push(new CppFixmeFixer());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            fixers.push(new CppCommentedCodeFixer());
        }

        return fixers;

    }

}
