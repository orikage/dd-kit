import { describe, it, expect } from 'vitest'
import { generateUbiquitousLanguagePrompt } from './ubiquitous-language'
import { AnalysisResult } from '../types'

describe('generateUbiquitousLanguagePrompt', () => {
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
        const prompt = generateUbiquitousLanguagePrompt(mockAnalysis)

        expect(prompt).toContain('以下の分析結果から、ユビキタス言語辞書をMarkdown形式で生成してください。')
        expect(prompt).toContain('Markdownのみを出力してください。')
    })
})
