import { describe, it, expect } from 'vitest'
import { generateDomainSpec } from './spec-yaml'
import { AnalysisResult } from '../types'

describe('generateDomainSpec', () => {
    it('should generate a domain spec object from analysis result', () => {
        const mockAnalysis: AnalysisResult = {
            terms: [{ term: 'T1', definition: 'D1', source: 'S1', confidence: 1 }],
            rules: [],
            contexts: [],
            questions: [],
            contradictions: [],
            understandingScore: {
                overall: 80,
                contextBoundaries: 80,
                lifecycle: 80,
                businessRules: 80,
                integrationPatterns: 80,
                exceptionHandling: 80,
                nonFunctional: 80
            }
        }
        const sourceFiles = ['test.md']
        const domainName = 'test-domain'

        const spec = generateDomainSpec(domainName, mockAnalysis, sourceFiles)

        expect(spec.domain_name).toBe(domainName)
        expect(spec.sources[0].file).toBe('test.md')
        expect(spec.understanding.overall).toBe(80)
        expect(spec.approvals.ubiquitous_language.total).toBe(1)
    })
})
