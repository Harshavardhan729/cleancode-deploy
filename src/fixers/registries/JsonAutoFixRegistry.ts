import { IAutoFixer } from '../interfaces/IAutoFixer';
import { JsonTodoFixer } from '../json/JsonTodoFixer';
import { JsonFixmeFixer } from '../json/JsonFixmeFixer';
import { ConfigurationService } from '../../services/ConfigurationService';

export class JsonAutoFixRegistry {

    public static getFixers(): IAutoFixer[] {

        const fixers: IAutoFixer[] = [];

        if (ConfigurationService.isRuleEnabled('todo')) {
            fixers.push(new JsonTodoFixer());
        }

        if (ConfigurationService.isRuleEnabled('fixme')) {
            fixers.push(new JsonFixmeFixer());
        }

        return fixers;

    }

}
