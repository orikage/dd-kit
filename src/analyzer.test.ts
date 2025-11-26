import { describe, it, expect, vi, beforeEach } from 'vitest'
import { runAnalysis } from './analyzer'
import Anthropic from '@anthropic-ai/sdk'

// Mock Anthropic
const mockCreate = vi.fn()
const mockClient = {
    messages: {
        create: mockCreate
    }
} as unknown as Anthropic

describe('runAnalysis', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('should call AI and return parsed JSON', async () => {
        const contents = [{ file: 'test.md', content: 'content' }]
        const mockResponse = {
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
            content: [{ text: JSON.stringify(mockResponse) }]
        })

        const result = await runAnalysis(mockClient, contents)

        expect(mockCreate).toHaveBeenCalled()
        expect(result).toEqual(mockResponse)
    })

    it('should handle markdown code blocks in response', async () => {
        const contents = [{ file: 'test.md', content: 'content' }]
        const mockResponse = { terms: [] }

        mockCreate.mockResolvedValue({
            content: [{ text: '```json\n' + JSON.stringify(mockResponse) + '\n```' }]
        })

        const result = await runAnalysis(mockClient, contents)

        expect(result).toEqual(mockResponse)
    })
})
