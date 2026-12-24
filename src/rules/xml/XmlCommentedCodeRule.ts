import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class XmlCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'XML003';

    public readonly description =
        'Detect commented-out markup';

    protected readonly commentPrefix = '<!--';

    protected readonly codeIndicators = [
        '</',
        '/>',
        '="'
    ];

}
