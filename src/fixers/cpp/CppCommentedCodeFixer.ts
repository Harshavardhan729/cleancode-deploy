import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class CppCommentedCodeFixer implements IAutoFixer {

    public readonly name = 'cpp commented code';

    public readonly language = 'cpp';

    public readonly category =
        AutoFixCategory.Comment;

    public readonly severity =
        AutoFixSeverity.Review;

    public canFix(
        line: string
    ): boolean {

        const trimmed = line.trim();

        if (!trimmed.startsWith('//')) {
            return false;
        }

        const comment = trimmed.substring(2).trim();

        return comment.includes(';') ||
            comment.includes('{') ||
            comment.includes('}') ||
            comment.includes('=') ||
            comment.startsWith('if ') ||
            comment.startsWith('for ') ||
            comment.startsWith('while ') ||
            comment.startsWith('return ') ||
            comment.startsWith('int ') ||
            comment.startsWith('void ') ||
            comment.includes('printf(');

    }

}
