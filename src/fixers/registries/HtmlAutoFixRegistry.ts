import { IAutoFixer } from '../interfaces/IAutoFixer';
import { HtmlTodoFixer } from '../html/HtmlTodoFixer';
import { HtmlFixmeFixer } from '../html/HtmlFixmeFixer';
import { HtmlCommentedCodeFixer } from '../html/HtmlCommentedCodeFixer';
import { ConfigurationService } from '../../services/ConfigurationService';

export class HtmlAutoFixRegistry {

    public static getFixers(): IAutoFixer[] {

        const fixers: IAutoFixer[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            fixers.push(new HtmlTodoFixer());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            fixers.push(new HtmlFixmeFixer());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            fixers.push(new HtmlCommentedCodeFixer());
        }

        return fixers;

    }

}
