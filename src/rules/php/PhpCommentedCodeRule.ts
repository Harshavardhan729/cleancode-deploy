import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class PhpCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'PHP004';

    public readonly description =
        'Detect commented-out code';

    protected readonly commentPrefix = '//';

    protected readonly codeIndicators = [
        ';',
        '{',
        '}',
        '$',
        '=',
        'if ',
        'for ',
        'while ',
        'return ',
        'function ',
        'echo '
    ];

}
