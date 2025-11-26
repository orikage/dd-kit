#!/usr/bin/env node
import Anthropic from '@anthropic-ai/sdk'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import yaml from 'yaml'
import { AnalysisResult } from './types'
import { generateAnalyzePrompt } from './prompts/analyze'
import { generateDomainSpec } from './generators/spec-yaml'
import { generateUbiquitousLanguage } from './generators/ubiquitous-language'
import { generateDomainAnalysis } from './generators/domain-analysis'
import { generateExamples } from './generators/examples'
import { runInit } from './commands/init'

if (command === 'init') {
    runInit()
    return
}

// If not init, assume analyze command
// Check if first arg is a command or domain name
let domainName: string
let files: string[]

if (command === 'analyze') {
    if (args.length < 3) {
        showUsage()
        process.exit(1)
    }
    domainName = args[1]
    files = args.slice(2)
} else {
    // Backward compatibility: npx dd-kit <domain> <files>
    if (args.length < 2) {
        showUsage()
        process.exit(1)
    }
    domainName = args[0]
    files = args.slice(1)
}

if (!process.env.ANTHROPIC_API_KEY) {
    console.error('❌ エラー: ANTHROPIC_API_KEY 環境変数が設定されていません')
    process.exit(1)
}

for (const file of files) {
    if (!existsSync(file)) {
        console.error(`❌ エラー: ファイルが見つかりません: ${file}`)
        process.exit(1)
    }
}

await analyzeDocuments(domainName, files)
}

function showUsage() {
    console.error('使い方:')
    console.error('  初期化: npx dd-kit init')
    console.error('  分析:   npx dd-kit <domain-name> <file1.md> [file2.md...]')
}

export async function analyzeDocuments(domainName: string, files: string[]) {
    console.log('🧠 ドキュメントを分析中...')

    try {
        const contents = files.map(file => ({
            file,
            content: readFileSync(file, 'utf-8')
        }))

        console.log('   Claude APIで分析中...')
        const analysis = await runAnalysis(client, contents)

        console.log('   ドキュメントを生成中...')
        await generateDocuments(domainName, analysis, files)

        console.log('\n✅ 分析完了！')

    } catch (error: any) {
        console.error('\n❌ エラーが発生しました:', error.message)
        process.exit(1)
    }
}

export async function runAnalysis(
    client: Anthropic,
    contents: Array<{ file: string; content: string }>
): Promise<AnalysisResult> {

    const allContent = contents
        .map(c => `# ファイル: ${c.file}\n\n${c.content}`)
        .join('\n\n---\n\n')

    const prompt = generateAnalyzePrompt(allContent)

    const response = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 8000,
        messages: [{ role: 'user', content: prompt }]
    })

    // @ts-ignore
    const text = response.content[0].text
    const jsonMatch = text.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/)
    const jsonText = jsonMatch ? jsonMatch[1] : text

    try {
        return JSON.parse(jsonText.trim())
    } catch (e) {
        throw new Error('AIの応答をJSONとして解析できませんでした')
    }
}

async function generateDocuments(
    domainName: string,
    analysis: AnalysisResult,
    sourceFiles: string[]
) {
    mkdirSync('.domain/analysis', { recursive: true })
    mkdirSync('.domain/sources', { recursive: true })

    // 1. domain-spec.yaml
    const spec = generateDomainSpec(domainName, analysis, sourceFiles)
    const specYaml = yaml.stringify(spec, { lineWidth: 0, indent: 2 })
    const header = `# ドメイン分析メタデータ\n# このファイルはドメイン理解の状態を管理します\n\n`
    writeFileSync('.domain/domain-spec.yaml', header + specYaml)

    // 2-4. Markdown Docs
    const [ubiquitousLanguage, domainAnalysis, examples] = await Promise.all([
        generateUbiquitousLanguage(client, analysis),
        generateDomainAnalysis(client, analysis),
        generateExamples(client, analysis)
    ])

    writeFileSync('.domain/analysis/ubiquitous_language.md', ubiquitousLanguage)
    writeFileSync('.domain/analysis/domain_analysis.md', domainAnalysis)
    writeFileSync('.domain/analysis/examples.md', examples)
}

if (import.meta.url === `file://${process.argv[1]}`) {
    main().catch(console.error)
}
