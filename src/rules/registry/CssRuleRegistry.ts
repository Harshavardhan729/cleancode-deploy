import { IRule } from '../interfaces/IRule';
import { CssTodoRule } from '../css/CssTodoRule';
import { CssFixmeRule } from '../css/CssFixmeRule';
import { CssCommentedCodeRule } from '../css/CssCommentedCodeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class CssRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new CssTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new CssFixmeRule());
        }

        if (ConfigurationService.isRuleEnabled('commentedCode')) {
            rules.push(new CssCommentedCodeRule());
        }

        return rules;
    }

}
