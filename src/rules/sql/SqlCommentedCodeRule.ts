import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class SqlCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'SQL004';

    public readonly description =
        'Detect commented-out SQL statements';

    protected readonly commentPrefix = '--';

    protected readonly codeIndicators = [
        ';',
        'SELECT ',
        'INSERT ',
        'UPDATE ',
        'DELETE ',
        'FROM ',
        'WHERE ',
        'PRINT '
    ];

}
