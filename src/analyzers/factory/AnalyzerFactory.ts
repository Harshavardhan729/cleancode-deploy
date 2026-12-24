import { IAnalyzer } from '../interfaces/IAnalyzer';
import { JavaScriptAnalyzer } from '../javascript/JavaScriptAnalyzer';
import { PythonAnalyzer } from '../python/PythonAnalyzer';
import { JavaAnalyzer } from '../java/JavaAnalyzer';
import { CSharpAnalyzer } from '../csharp/CSharpAnalyzer';
import { GoAnalyzer } from '../go/GoAnalyzer';
import { PhpAnalyzer } from '../php/PhpAnalyzer';
import { CppAnalyzer } from '../cpp/CppAnalyzer';
import { CssAnalyzer } from '../css/CssAnalyzer';
import { HtmlAnalyzer } from '../html/HtmlAnalyzer';
import { JsonAnalyzer } from '../json/JsonAnalyzer';
import { YamlAnalyzer } from '../yaml/YamlAnalyzer';
import { XmlAnalyzer } from '../xml/XmlAnalyzer';
import { SqlAnalyzer } from '../sql/SqlAnalyzer';
import { MarkdownAnalyzer } from '../markdown/MarkdownAnalyzer';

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

            case 'cpp':
            case 'c':
                return new CppAnalyzer();

            case 'css':
            case 'scss':
                return new CssAnalyzer();

            case 'html':
                return new HtmlAnalyzer();

            case 'json':
                return new JsonAnalyzer();

            case 'yaml':
                return new YamlAnalyzer();

            case 'xml':
                return new XmlAnalyzer();

            case 'sql':
                return new SqlAnalyzer();

            case 'markdown':
                return new MarkdownAnalyzer();

            default:
                return undefined;

        }

    }

}
