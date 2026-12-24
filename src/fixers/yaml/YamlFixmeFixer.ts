import { IAutoFixer } from '../interfaces/IAutoFixer';
import { AutoFixCategory } from '../../models/AutoFixCategory';
import { AutoFixSeverity } from '../../models/AutoFixSeverity';

export class YamlFixmeFixer implements IAutoFixer {

    public readonly name = 'yaml FIXME';

    public readonly language = 'yaml';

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
