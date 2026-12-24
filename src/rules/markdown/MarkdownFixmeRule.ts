import { IssueSeverity } from '../../models/IssueSeverity';
import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class MarkdownFixmeRule extends TextPatternRule {

    public readonly id = 'MD002';

    public readonly description =
        'Detect FIXME markers';

    protected readonly pattern =
        'FIXME';

    protected readonly message =
        'FIXME marker detected';

    protected override severity =
        IssueSeverity.Warning;

    protected override ignoreCommentLines =
        false;

    protected readonly category =
        RuleCategory.Documentation;

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'FIXME Marker'

        };

    }

}
