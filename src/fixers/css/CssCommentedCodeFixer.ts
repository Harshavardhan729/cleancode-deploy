import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class CssCommentedCodeFixer implements IAutoFixer {

    public readonly name = 'css commented code';

    public readonly language = 'css';

    public readonly category =
        AutoFixCategory.Comment;

    public readonly severity =
        AutoFixSeverity.Review;

    public canFix(
        line: string
    ): boolean {

        const trimmed = line.trim();

        if (!trimmed.startsWith('/*')) {
            return false;
        }

        const comment = trimmed.substring(2).trim();

        return comment.includes(':') ||
            comment.includes(';') ||
            comment.includes('{') ||
            comment.includes('}');

    }

}
