import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class SqlPrintFixer implements IAutoFixer {

    public readonly name = 'sql PRINT';

    public readonly language = 'sql';

    public readonly category =
        AutoFixCategory.DebugCode;

    public readonly severity =
        AutoFixSeverity.Safe;

    public canFix(
        line: string
    ): boolean {

        return line.trim().startsWith('PRINT ');

    }

}
