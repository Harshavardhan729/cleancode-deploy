import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class JavaSystemOutPrintlnRule extends TextPatternRule {

    public readonly id = 'JV001';

    public readonly description =
        'Detect System.out.println statements';

    protected readonly category =
        RuleCategory.Debugging;

    protected readonly pattern =
        'System.out.println(';

    protected readonly message =
        'System.out.println detected';

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'System.out.println'

        };

    }

}
