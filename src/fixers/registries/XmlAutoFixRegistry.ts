import { IAutoFixer } from '../interfaces/IAutoFixer';
import { XmlTodoFixer } from '../xml/XmlTodoFixer';
import { XmlFixmeFixer } from '../xml/XmlFixmeFixer';
import { XmlCommentedCodeFixer } from '../xml/XmlCommentedCodeFixer';
import { ConfigurationService } from '../../services/ConfigurationService';

export class XmlAutoFixRegistry {

    public static getFixers(): IAutoFixer[] {

        const fixers: IAutoFixer[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            fixers.push(new XmlTodoFixer());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            fixers.push(new XmlFixmeFixer());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            fixers.push(new XmlCommentedCodeFixer());
        }

        return fixers;

    }

}
