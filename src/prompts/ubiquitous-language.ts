import { AnalysisResult } from '../types'

export function generateUbiquitousLanguagePrompt(analysis: AnalysisResult): string {
    return `
以下の分析結果から、ユビキタス言語辞書をMarkdown形式で生成してください。

# 分析結果
${JSON.stringify(analysis, null, 2)}

# 要件
- 各用語ごとにセクションを作成（##見出し）
- 定義、同義語、状態遷移、関連用語、出典を含める
- 最後に索引（50音順）を追加
- 読みやすく、実装時に参照しやすい形式
- タイトルは「# ユビキタス言語辞書」

Markdownのみを出力してください。
  `
}
