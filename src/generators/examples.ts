import Anthropic from '@anthropic-ai/sdk'
import { AnalysisResult } from '../types'
import { generateExamplesPrompt } from '../prompts/examples'

export async function generateExamples(
    client: Anthropic,
    analysis: AnalysisResult
): Promise<string> {
    const prompt = generateExamplesPrompt(analysis)

    const response = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 6000,
        messages: [{ role: 'user', content: prompt }]
    })

    // @ts-ignore
    return response.content[0].text
}
