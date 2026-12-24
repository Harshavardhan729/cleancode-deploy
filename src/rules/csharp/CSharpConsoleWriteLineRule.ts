import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class CSharpConsoleWriteLineRule extends TextPatternRule {

    public readonly id = 'CS001';

    public readonly description =
        'Detect Console.WriteLine statements';

    protected readonly category =
        RuleCategory.Debugging;

    protected readonly pattern =
        'Console.WriteLine(';

    protected readonly message =
        'Console.WriteLine detected';

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'Console.WriteLine'

        };

    }

}
