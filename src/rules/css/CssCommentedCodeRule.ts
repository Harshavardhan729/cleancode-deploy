import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class CssCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'CSS003';

    public readonly description =
        'Detect commented-out CSS rules';

    protected readonly commentPrefix = '/*';

    protected readonly codeIndicators = [
        ':',
        ';',
        '{',
        '}'
    ];

}
