import { AutoFixSeverity } from './AutoFixSeverity';

export interface PreviewReport {

    file: string;

    extension: string;

    language: string;

    riskLevel: AutoFixSeverity;

    proposedFixes: number;

    estimatedLinesChanged: number;

    rules: string[];

    categories: string[];

    severities: string[];

}