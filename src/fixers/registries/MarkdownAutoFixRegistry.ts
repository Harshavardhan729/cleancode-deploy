import { IAutoFixer } from '../interfaces/IAutoFixer';
import { MarkdownTodoFixer } from '../markdown/MarkdownTodoFixer';
import { MarkdownFixmeFixer } from '../markdown/MarkdownFixmeFixer';
import { MarkdownCommentedCodeFixer } from '../markdown/MarkdownCommentedCodeFixer';
import { ConfigurationService } from '../../services/ConfigurationService';

export class MarkdownAutoFixRegistry {

    public static getFixers(): IAutoFixer[] {

        const fixers: IAutoFixer[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            fixers.push(new MarkdownTodoFixer());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            fixers.push(new MarkdownFixmeFixer());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            fixers.push(new MarkdownCommentedCodeFixer());
        }

        return fixers;

    }

}
