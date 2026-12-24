import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class SqlPrintRule extends TextPatternRule {

    public readonly id = 'SQL001';

    public readonly description =
        'Detect PRINT debug statements';

    protected readonly category =
        RuleCategory.Debugging;

    protected readonly pattern =
        'PRINT ';

    protected readonly message =
        'PRINT statement detected';

    protected override commentPrefix = '--';

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'PRINT Statement'

        };

    }

}
