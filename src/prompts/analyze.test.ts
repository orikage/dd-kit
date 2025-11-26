import { describe, it, expect } from 'vitest'
import { generateAnalyzePrompt } from './analyze'

describe('generateAnalyzePrompt', () => {
    it('should generate a prompt with the given content', () => {
        const content = 'Test meeting content'
        const prompt = generateAnalyzePrompt(content)

        expect(prompt).toContain('以下の議事録からドメイン駆動設計の観点で情報を抽出してください。')
        expect(prompt).toContain(content)
        expect(prompt).toContain('JSON形式で以下の構造で出力してください：')
    })
})
