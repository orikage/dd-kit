import Anthropic from '@anthropic-ai/sdk'
import { AnalysisResult } from '../types'
import { generateDomainAnalysisPrompt } from '../prompts/domain-analysis'

export async function generateDomainAnalysis(
    client: Anthropic,
    analysis: AnalysisResult
): Promise<string> {
    const prompt = generateDomainAnalysisPrompt(analysis)

    const response = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 6000,
        messages: [{ role: 'user', content: prompt }]
    })

    // @ts-ignore
    return response.content[0].text
}
