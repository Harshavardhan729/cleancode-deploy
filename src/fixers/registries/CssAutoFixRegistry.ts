import { IAutoFixer } from '../interfaces/IAutoFixer';
import { CssTodoFixer } from '../css/CssTodoFixer';
import { CssFixmeFixer } from '../css/CssFixmeFixer';
import { CssCommentedCodeFixer } from '../css/CssCommentedCodeFixer';
import { ConfigurationService } from '../../services/ConfigurationService';

export class CssAutoFixRegistry {

    public static getFixers(): IAutoFixer[] {

        const fixers: IAutoFixer[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            fixers.push(new CssTodoFixer());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            fixers.push(new CssFixmeFixer());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            fixers.push(new CssCommentedCodeFixer());
        }

        return fixers;

    }

}
