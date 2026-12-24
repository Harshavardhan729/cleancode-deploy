import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class MarkdownCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'MD003';

    public readonly description =
        'Detect commented-out markup';

    protected readonly commentPrefix = '<!--';

    protected readonly codeIndicators = [
        '</',
        '/>',
        '="'
    ];

}
