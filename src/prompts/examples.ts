import { AnalysisResult } from '../types'

export function generateExamplesPrompt(analysis: AnalysisResult): string {
    return `
以下の分析結果から、実装時の参考となる事例集をMarkdown形式で生成してください。

# 分析結果
${JSON.stringify(analysis, null, 2)}

# 要件
- タイトル: 「# ドメイン事例集」
- 正常系シナリオ（具体的なステップ付き）
- 例外系シナリオ（不明点も「⚠️ 不明点」として記載）
- データ例（JSON形式、コードブロック）
- 実装時の注意点（トランザクション、同時実行制御など）
- 用語の正しい使用例と避けるべき表現

実装者が迷わないよう、具体的に記述してください。
Markdownのみを出力してください。
  `
}
