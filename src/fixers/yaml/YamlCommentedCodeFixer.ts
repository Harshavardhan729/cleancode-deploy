import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class YamlCommentedCodeFixer implements IAutoFixer {

    public readonly name = 'yaml commented entry';

    public readonly language = 'yaml';

    public readonly category =
        AutoFixCategory.Comment;

    public readonly severity =
        AutoFixSeverity.Review;

    public canFix(
        line: string
    ): boolean {

        const trimmed = line.trim();

        if (!trimmed.startsWith('#')) {
            return false;
        }

        const comment = trimmed.substring(1).trim();

        return comment.includes(': ') ||
            comment.includes('- ');

    }

}
