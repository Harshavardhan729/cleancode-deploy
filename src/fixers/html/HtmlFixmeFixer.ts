import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class HtmlFixmeFixer implements IAutoFixer {

    public readonly name = 'html FIXME';

    public readonly language = 'html';

    public readonly category =
        AutoFixCategory.Comment;

    public readonly severity =
        AutoFixSeverity.Safe;

    public canFix(
        line: string
    ): boolean {

        return line.includes('FIXME');

    }

}
