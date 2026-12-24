import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class JsonTodoFixer implements IAutoFixer {

    public readonly name = 'json TODO';

    public readonly language = 'json';

    public readonly category =
        AutoFixCategory.Comment;

    // JSON has no comment syntax, so a line containing TODO is always a
    // real line of structural data — removing it is riskier than removing
    // an actual comment line in any other supported language.
    public readonly severity =
        AutoFixSeverity.Review;

    public canFix(
        line: string
    ): boolean {

        return line.includes('TODO');

    }

}
