import { IRule } from '../interfaces/IRule';
import { JsonTodoRule } from '../json/JsonTodoRule';
import { JsonFixmeRule } from '../json/JsonFixmeRule';
import { ConfigurationService } from '../../services/ConfigurationService';

export class JsonRuleRegistry {

    public static getRules(): IRule[] {

        const rules: IRule[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            rules.push(new JsonTodoRule());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            rules.push(new JsonFixmeRule());
        }

        return rules;
    }

}
