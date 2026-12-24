import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class PythonCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'PY004';

    public readonly description =
        'Detect commented-out code';

    protected readonly commentPrefix = '#';

    protected readonly codeIndicators = [
        ':',
        '=',
        '(',
        'def ',
        'class ',
        'if ',
        'elif ',
        'for ',
        'while ',
        'return ',
        'import ',
        'print('
    ];

}
