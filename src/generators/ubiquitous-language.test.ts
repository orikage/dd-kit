import { describe, it, expect, vi } from 'vitest'
import { generateUbiquitousLanguage } from './ubiquitous-language'
import { AnalysisResult } from '../types'
import Anthropic from '@anthropic-ai/sdk'

// Mock Anthropic client
const mockCreate = vi.fn()
const mockClient = {
    messages: {
        create: mockCreate
    }
} as unknown as Anthropic

describe('generateUbiquitousLanguage', () => {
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
            content: [{ text: '# Ubiquitous Language Dictionary' }]
        })

        const result = await generateUbiquitousLanguage(mockClient, mockAnalysis)

        expect(mockCreate).toHaveBeenCalled()
        expect(result).toBe('# Ubiquitous Language Dictionary')
    })
})
