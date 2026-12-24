import { CommentedCodePatternRule } from '../base/CommentedCodePatternRule';

export class YamlCommentedCodeRule extends CommentedCodePatternRule {

    public readonly id = 'YAML003';

    public readonly description =
        'Detect commented-out YAML entries';

    protected readonly commentPrefix = '#';

    protected readonly codeIndicators = [
        ': ',
        '- '
    ];

}
