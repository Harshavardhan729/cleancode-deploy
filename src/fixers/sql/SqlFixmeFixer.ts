import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class SqlFixmeFixer implements IAutoFixer {

    public readonly name = 'sql FIXME';

    public readonly language = 'sql';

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
