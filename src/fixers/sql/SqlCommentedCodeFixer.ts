import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class SqlCommentedCodeFixer implements IAutoFixer {

    public readonly name = 'sql commented statement';

    public readonly language = 'sql';

    public readonly category =
        AutoFixCategory.Comment;

    public readonly severity =
        AutoFixSeverity.Review;

    public canFix(
        line: string
    ): boolean {

        const trimmed = line.trim();

        if (!trimmed.startsWith('--')) {
            return false;
        }

        const comment = trimmed.substring(2).trim();

        return comment.includes(';') ||
            comment.includes('SELECT ') ||
            comment.includes('INSERT ') ||
            comment.includes('UPDATE ') ||
            comment.includes('DELETE ') ||
            comment.includes('FROM ') ||
            comment.includes('WHERE ') ||
            comment.includes('PRINT ');

    }

}
