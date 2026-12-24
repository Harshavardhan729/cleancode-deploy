import { IssueSeverity } from '../../models/IssueSeverity';
import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class PythonFixmeRule extends TextPatternRule {

    public readonly id = 'PY003';

    public readonly description =
        'Detect FIXME comments';

    protected readonly pattern =
        'FIXME';

    protected readonly message =
        'FIXME comment detected';

    protected override severity =
        IssueSeverity.Warning;

    protected override ignoreCommentLines =
        false;

    protected override commentPrefix = '#';

    protected readonly category =
        RuleCategory.Documentation;

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'FIXME Comment'

        };

    }

}
