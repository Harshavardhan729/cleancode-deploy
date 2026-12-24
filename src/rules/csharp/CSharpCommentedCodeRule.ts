import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class CSharpCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'CS004';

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
        'Console.WriteLine('
    ];

}
