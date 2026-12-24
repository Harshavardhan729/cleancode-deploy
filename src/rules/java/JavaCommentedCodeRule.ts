import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class JavaCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'JV004';

    public readonly description =
        'Detect commented-out code';

    protected readonly commentPrefix = '//';

    protected readonly codeIndicators = [
        ';',
        '{',
        '}',
        '=',
        'if ',
        'for ',
        'while ',
        'return ',
        'public ',
        'private ',
        'protected ',
        'class ',
        'System.out.println('
    ];

}
