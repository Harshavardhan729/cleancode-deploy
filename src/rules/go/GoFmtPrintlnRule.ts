import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class GoFmtPrintlnRule extends TextPatternRule {

    public readonly id = 'GO001';

    public readonly description =
        'Detect fmt.Println statements';

    protected readonly category =
        RuleCategory.Debugging;

    protected readonly pattern =
        'fmt.Println(';

    protected readonly message =
        'fmt.Println detected';

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'fmt.Println'

        };

    }

}
