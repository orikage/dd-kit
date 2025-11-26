import { describe, it, expect } from 'vitest'
import { generateExamplesPrompt } from './examples'
import { AnalysisResult } from '../types'

describe('generateExamplesPrompt', () => {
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
        const prompt = generateExamplesPrompt(mockAnalysis)

        expect(prompt).toContain('以下の分析結果から、実装時の参考となる事例集をMarkdown形式で生成してください。')
        expect(prompt).toContain('Markdownのみを出力してください。')
    })
})
