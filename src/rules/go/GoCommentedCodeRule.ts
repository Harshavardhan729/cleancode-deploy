import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class GoCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'GO004';

    public readonly description =
        'Detect commented-out code';

    protected readonly commentPrefix = '//';

    protected readonly codeIndicators = [
        ';',
        '{',
        '}',
        ':=',
        '=',
        'if ',
        'for ',
        'return ',
        'func ',
        'var ',
        'fmt.Println('
    ];

}
