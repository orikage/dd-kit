import { AnalysisResult } from '../types'

export function generateDomainAnalysisPrompt(analysis: AnalysisResult): string {
    return `
以下の分析結果から、ドメイン分析レポートをMarkdown形式で生成してください。

# 分析結果
${JSON.stringify(analysis, null, 2)}

# 要件
- タイトル: 「# ドメイン分析レポート」
- 理解度サマリ（プログレスバー ████ 形式）
- コンテキストごとの理解度と明確な点・不明な点
- 発見された情報のサマリ
- 不明な点（優先度順、HIGH/MEDIUM/LOW）
- 矛盾点があれば指摘
- 次回改善すべき点

視覚的にわかりやすく、絵文字も使用してください。
Markdownのみを出力してください。
  `
}
