import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class PhpEchoRule extends TextPatternRule {

    public readonly id = 'PHP001';

    public readonly description =
        'Detect echo statements';

    protected readonly category =
        RuleCategory.Debugging;

    protected readonly pattern =
        'echo ';

    protected readonly message =
        'echo detected';

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'Echo Statement'

        };

    }

}
