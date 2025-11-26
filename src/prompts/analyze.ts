export function generateAnalyzePrompt(content: string): string {
    return `
以下の議事録からドメイン駆動設計の観点で情報を抽出してください。

# 議事録
${content}

# 抽出してほしい情報
1. ユビキタス言語（用語とその定義）
2. ビジネスルール（不変条件）
3. 推測される境界付けられたコンテキスト
4. 不明な点（議事録で明示されていない重要事項）
5. 矛盾している箇所

# 出力形式
JSON形式で以下の構造で出力してください：

{
  "terms": [
    {
      "term": "用語名",
      "definition": "定義",
      "aliases": ["別名"],
      "lifecycle": ["状態1", "状態2"],
      "relatedTerms": ["関連用語"],
      "source": "出典（ファイル名と行数）",
      "confidence": 0.9
    }
  ],
  "rules": [
    {
      "rule": "ルール内容",
      "type": "invariant",
      "source": "出典",
      "confidence": 0.85
    }
  ],
  "contexts": [
    {
      "name": "コンテキスト名",
      "responsibilities": ["責務1", "責務2"],
      "relationships": [
        {
          "targetContext": "他のコンテキスト",
          "type": "customer-supplier"
        }
      ],
      "confidence": 0.9
    }
  ],
  "questions": [
    {
      "id": "Q001",
      "question": "質問内容",
      "priority": "high",
      "category": "lifecycle",
      "context": "なぜこの質問が必要か",
      "blocking": true
    }
  ],
  "contradictions": [
    {
      "issue": "矛盾の内容",
      "sources": ["出典1", "出典2"],
      "description": "詳細説明"
    }
  ],
  "understandingScore": {
    "overall": 78,
    "contextBoundaries": 95,
    "lifecycle": 85,
    "businessRules": 80,
    "integrationPatterns": 60,
    "exceptionHandling": 45,
    "nonFunctional": 20
  }
}

confidenceは0-1の値で、情報の確実性を表します。
JSONのみを出力してください。説明文は不要です。
  `
}
