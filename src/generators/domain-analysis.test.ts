import { describe, it, expect, vi } from 'vitest'
import { generateDomainAnalysis } from './domain-analysis'
import { AnalysisResult } from '../types'
import Anthropic from '@anthropic-ai/sdk'

const mockCreate = vi.fn()
const mockClient = {
    messages: {
        create: mockCreate
    }
} as unknown as Anthropic

describe('generateDomainAnalysis', () => {
    it('should call AI with correct prompt and return content', async () => {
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

        mockCreate.mockResolvedValue({
            content: [{ text: '# Domain Analysis Report' }]
        })

        const result = await generateDomainAnalysis(mockClient, mockAnalysis)

        expect(mockCreate).toHaveBeenCalled()
        expect(result).toBe('# Domain Analysis Report')
    })
})
