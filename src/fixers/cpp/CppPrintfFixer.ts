import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class CppPrintfFixer implements IAutoFixer {

    public readonly name = 'cpp printf';

    public readonly language = 'cpp';

    public readonly category =
        AutoFixCategory.DebugCode;

    public readonly severity =
        AutoFixSeverity.Safe;

    public canFix(
        line: string
    ): boolean {

        return line.trim().startsWith('printf(');

    }

}
