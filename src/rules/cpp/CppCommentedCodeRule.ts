import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class CppCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'CPP004';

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
        'int ',
        'void ',
        'printf('
    ];

}
