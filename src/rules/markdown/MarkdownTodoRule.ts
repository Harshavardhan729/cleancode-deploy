import { IssueSeverity } from '../../models/IssueSeverity';
import { TextPatternRule } from '../base/TextPatternRule';
import { RuleCategory } from '../../models/RuleCategory';

export class MarkdownTodoRule extends TextPatternRule {

    public readonly id = 'MD001';

    public readonly description =
        'Detect TODO markers';

    protected readonly pattern =
        'TODO';

    protected readonly message =
        'TODO marker detected';

    protected override severity =
        IssueSeverity.Info;

    protected override ignoreCommentLines =
        false;

    protected readonly category =
        RuleCategory.Documentation;

    public override get metadata() {

        return {

            ...super.metadata,

            title: 'TODO Marker'

        };

    }

}
