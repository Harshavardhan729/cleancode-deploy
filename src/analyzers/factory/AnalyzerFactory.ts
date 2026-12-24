import { IAnalyzer } from '../interfaces/IAnalyzer';
import { JavaScriptAnalyzer } from '../javascript/JavaScriptAnalyzer';
import { PythonAnalyzer } from '../python/PythonAnalyzer';
import { JavaAnalyzer } from '../java/JavaAnalyzer';
import { CSharpAnalyzer } from '../csharp/CSharpAnalyzer';
import { GoAnalyzer } from '../go/GoAnalyzer';
import { PhpAnalyzer } from '../php/PhpAnalyzer';

export class AnalyzerFactory {

    public static getAnalyzer(language: string): IAnalyzer | undefined {

        switch (language) {

            case 'javascript':
            case 'typescript':
            case 'javascriptreact':
            case 'typescriptreact':
                return new JavaScriptAnalyzer();

            case 'python':
                return new PythonAnalyzer();

            case 'java':
                return new JavaAnalyzer();

            case 'csharp':
                return new CSharpAnalyzer();

            case 'go':
                return new GoAnalyzer();

            case 'php':
                return new PhpAnalyzer();

            default:
                return undefined;

        }

    }

}
