import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class JsonFixmeFixer implements IAutoFixer {

    public readonly name = 'json FIXME';

    public readonly language = 'json';

    public readonly category =
        AutoFixCategory.Comment;

    // See JsonTodoFixer: JSON has no comments, so every line is structural.
    public readonly severity =
        AutoFixSeverity.Review;

    public canFix(
        line: string
    ): boolean {

        return line.includes('FIXME');

    }

}
