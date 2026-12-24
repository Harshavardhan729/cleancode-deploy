import { IAutoFixer } from '../interfaces/IAutoFixer';
import { YamlTodoFixer } from '../yaml/YamlTodoFixer';
import { YamlFixmeFixer } from '../yaml/YamlFixmeFixer';
import { YamlCommentedCodeFixer } from '../yaml/YamlCommentedCodeFixer';
import { ConfigurationService } from '../../services/ConfigurationService';

export class YamlAutoFixRegistry {

    public static getFixers(): IAutoFixer[] {

        const fixers: IAutoFixer[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            fixers.push(new YamlTodoFixer());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            fixers.push(new YamlFixmeFixer());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            fixers.push(new YamlCommentedCodeFixer());
        }

        return fixers;

    }

}
