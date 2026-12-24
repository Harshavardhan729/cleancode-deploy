import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class HtmlCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'HTML003';

    public readonly description =
        'Detect commented-out markup';

    protected readonly commentPrefix = '<!--';

    protected readonly codeIndicators = [
        '</',
        '/>',
        '="'
    ];

}
