import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class PythonPrintRule extends TextPatternRule {

    public readonly id = 'PY001';

    public readonly description =
        'Detect print statements';

    protected readonly category =
        RuleCategory.Debugging;

    protected readonly pattern =
        'print(';

    protected readonly message =
        'print() detected';

    protected override commentPrefix = '#';

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'Print Statement'

        };

    }

}
