import Anthropic from '@anthropic-ai/sdk'
import { AnalysisResult } from '../types'
import { generateUbiquitousLanguagePrompt } from '../prompts/ubiquitous-language'

export async function generateUbiquitousLanguage(
    client: Anthropic,
    analysis: AnalysisResult
): Promise<string> {
    const prompt = generateUbiquitousLanguagePrompt(analysis)

    const response = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 6000,
        messages: [{ role: 'user', content: prompt }]
    })

    // @ts-ignore - content[0] is TextBlock
    return response.content[0].text
}
