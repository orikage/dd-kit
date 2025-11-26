import { describe, it, expect } from 'vitest'
import { generateDomainAnalysisPrompt } from './domain-analysis'
import { AnalysisResult } from '../types'

describe('generateDomainAnalysisPrompt', () => {
    it('should generate a prompt with the analysis result', () => {
        const mockAnalysis: AnalysisResult = {
            terms: [],
            rules: [],
            contexts: [],
            questions: [],
            contradictions: [],
            understandingScore: {
                overall: 0,
                contextBoundaries: 0,
                lifecycle: 0,
                businessRules: 0,
                integrationPatterns: 0,
                exceptionHandling: 0,
                nonFunctional: 0
            }
        }
        const prompt = generateDomainAnalysisPrompt(mockAnalysis)

        expect(prompt).toContain('以下の分析結果から、ドメイン分析レポートをMarkdown形式で生成してください。')
        expect(prompt).toContain('Markdownのみを出力してください。')
    })
})
