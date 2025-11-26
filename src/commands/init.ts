import { writeFileSync, mkdirSync, existsSync, readFileSync, readdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export function runInit() {
    console.log('🚀 dd-kit プロジェクトを初期化中...')

    // 1. .domain ディレクトリ作成
    mkdirSync('.domain', { recursive: true })
    console.log('✅ .domain/ ディレクトリを作成しました')

    // 2. .cursorrules 生成
    const rulesTemplatePath = join(__dirname, '../templates/rules.md')
    const rulesContent = readFileSync(rulesTemplatePath, 'utf-8')

    // 既存の .cursorrules がある場合は追記、なければ作成
    const cursorRulesPath = '.cursorrules'
    if (existsSync(cursorRulesPath)) {
        const currentContent = readFileSync(cursorRulesPath, 'utf-8')
        if (!currentContent.includes('# dd-kit Rules')) {
            writeFileSync(cursorRulesPath, currentContent + '\n\n' + rulesContent)
            console.log('✅ .cursorrules にルールを追記しました')
        } else {
            console.log('ℹ️ .cursorrules は既に設定済みです')
        }
    } else {
        writeFileSync(cursorRulesPath, rulesContent)
        console.log('✅ .cursorrules を作成しました')
    }

    // 3. スラッシュコマンド生成
    const commandsDir = join(__dirname, '../templates/commands')
    const targetDirs = ['.claude/commands', '.cursor/commands']

    if (existsSync(commandsDir)) {
        const commandFiles = readdirSync(commandsDir)

        for (const targetDir of targetDirs) {
            mkdirSync(targetDir, { recursive: true })

            for (const file of commandFiles) {
                const srcPath = join(commandsDir, file)
                const destPath = join(targetDir, file)
                writeFileSync(destPath, readFileSync(srcPath, 'utf-8'))
            }
            console.log(`✅ ${targetDir} にコマンドを生成しました`)
        }
    }

    console.log('\n🎉 初期化完了！')
    console.log('次のステップ:')
    console.log('1. 議事録を用意する')
    console.log('2. npx dd-kit <domain-name> <meeting.md> で分析を開始')
    console.log('   または、スラッシュコマンド /dd-analyze を使用してください')
}
