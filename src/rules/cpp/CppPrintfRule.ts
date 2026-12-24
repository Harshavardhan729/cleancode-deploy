import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class CppPrintfRule extends TextPatternRule {

    public readonly id = 'CPP001';

    public readonly description =
        'Detect printf statements';

    protected readonly category =
        RuleCategory.Debugging;

    protected readonly pattern =
        'printf(';

    protected readonly message =
        'printf detected';

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'printf Statement'

        };

    }

}
