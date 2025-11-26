# dd-kit 設計資料

**バージョン:** 1.0  
**作成日:** 2024-11-22  
**対象:** cc-sddの前段階として使用するドメイン発見ツール

---

## 目次

1. [プロジェクト概要](#1-プロジェクト概要)
2. [設計思想](#2-設計思想)
3. [ドキュメント構造](#3-ドキュメント構造)
4. [生成ドキュメント詳細](#4-生成ドキュメント詳細)
5. [技術仕様](#5-技術仕様)
6. [実装仕様](#6-実装仕様)
7. [コマンド体系](#7-コマンド体系)
8. [フロー図](#8-フロー図)
9. [cc-sddとの連携](#9-cc-sddとの連携)
10. [実装優先度](#10-実装優先度)

---

## 1. プロジェクト概要

### 1.1 目的

議事録などのドキュメントから**ドメイン知識を自動抽出**し、ドメイン駆動設計（DDD）の前段階となる**ドメインモデル**を構築する。

### 1.2 背景

- cc-sddは「要件 → 設計 → タスク → 実装」のフローを提供
- しかし、**要件を書く前のドメイン理解**が困難
- 特にDDDの「ユビキタス言語」「境界付けられたコンテキスト」の発見が難しい

### 1.3 解決するもの

```
【従来】
会議 → 手動で仕様書作成 → cc-sdd

【dd-kit導入後】
会議 → 議事録 → dd-kit（自動分析） → 仕様書 → cc-sdd
```

### 1.4 主な機能

- ✅ 議事録からユビキタス言語を抽出
- ✅ ビジネスルールの発見
- ✅ コンテキスト境界の推測
- ✅ ドメイン理解度の可視化
- ✅ 承認状況の追跡
- ✅ cc-sdd形式の仕様書生成

---

## 2. 設計思想

### 2.1 核心原則

1. **要件ファースト**
   - 既存の議事録をそのまま利用可能
   - 段階的に精緻化
   - ユーザが仕様確認テンプレートに記述できるようにする

2. **承認フロー重視**
   - cc-sddのvalidate-gap/validate-designを参考
   - 承認率で次フェーズへの進行を制御

3. **コンテキスト効率**
   - YAMLでコメント付きメタデータ
   - Markdownで人間が読みやすいドキュメント

4. **cc-sdd互換**
   - スムーズに仕様書生成へ移行
   - EARS形式をサポート

### 2.2 参考にした設計

- **cc-sdd**: spec.json（承認フロー）
- **DDD**: ユビキタス言語、境界付けられたコンテキスト
- **Kiro IDE**: 仕様駆動開発のフロー

---

## 3. ドキュメント構造

```
.domain/
├── domain-spec.yaml              # メタデータ（承認状況、理解度）
│
├── analysis/
│   ├── ubiquitous_language.md    # ユビキタス言語辞書
│   ├── domain_analysis.md        # 分析レポート
│   └── examples.md               # 事例集
│
├── sources/                      # 元資料
│   ├── meeting_20241120.md
│   └── meeting_20241122.md
│
└── settings/                     # カスタマイズ（オプション）
    └── templates/
        ├── ubiquitous_language_template.md
        ├── domain_analysis_template.md
        └── examples_template.md
```

---

## 4. 生成ドキュメント詳細

### 4.1 domain-spec.yaml

**役割:** ドメイン分析のメタデータと承認状況を管理

**フォーマット:**

```yaml
# ドメイン分析メタデータ
# このファイルはドメイン理解の状態を管理します

domain_name: order-management
created_at: 2024-11-22T14:00:00Z
updated_at: 2024-11-22T15:30:00Z
language: ja
phase: analysis-completed  # initialized | analyzing | analysis-completed | spec-generated
version: "1.2"

# 分析対象のソース
sources:
  - file: meeting_20241120.md
    type: meeting_notes
    analyzed_at: 2024-11-22T14:00:00Z
    participants:
      - 田中さん（顧客）
      - 山田（開発）

# ドメイン理解度（%）
understanding:
  overall: 78  # 全体
  context_boundaries: 95    # コンテキスト境界
  lifecycle: 85             # ライフサイクル
  business_rules: 80        # ビジネスルール
  integration_patterns: 60  # 統合パターン
  exception_handling: 45    # 例外処理
  non_functional: 20        # 非機能要件
  
  notes: |
    基本フローは明確だが、例外処理と非機能要件が不足。
    特に在庫不足時の処理とエラーハンドリングが未定義。

# 承認状況
approvals:
  ubiquitous_language:
    generated: true
    approved: 8
    pending: 2
    total: 10
    approval_rate: 80  # %
    
    approved_items:
      - term: 注文
        approved_by: 田中さん
        approved_at: 2024-11-20
        
      - term: 在庫引き当て
        approved_by: 田中さん
        approved_at: 2024-11-20
    
    pending_items:
      - term: 部分出荷
        reason: 概念の必要性を確認中
        asked_at: 2024-11-22
        deadline: 2024-11-25
  
  business_rules:
    generated: true
    approved: 6
    pending: 4
    total: 10
    approval_rate: 60  # %
    
    approved_items:
      - rule: 在庫引当は注文確定時
        approved_by: 田中さん
        approved_at: 2024-11-20
        note: 支払い前に引き当てることを確認
    
    pending_items:
      - rule: 在庫不足時の処理
        candidates:
          - 注文確定を拒否
          - 一部商品のみ確定
          - 待機キュー登録
        priority: high
        blocking: true
        asked_at: 2024-11-22
  
  context_boundaries:
    generated: true
    approved: 6
    pending: 4
    total: 10
    approval_rate: 60  # %
    
    approved_items:
      - context: 注文管理コンテキスト
        approved_by: 田中さん
        approved_at: 2024-11-20

# 承認ゲート
approval_gate:
  threshold: 80  # 80%以上で次フェーズへ
  current_rate: 67
  passed: false
  
  blocking_items:
    - category: business_rules
      item: 在庫不足時の処理
      impact: 実装設計に直接影響

# 次のアクション
next_steps:
  immediate:
    - action: confirm_inventory_shortage_handling
      description: 在庫不足時の処理を確認
      priority: high
      blocking: true
      method: メール確認
      deadline: 2024-11-25

# cc-sdd連携
cc_sdd:
  compatible: true
  ready_for_spec_generation: false
  
  target_specs:
    - name: order-management
      type: context
      status: waiting_approval
  
  format:
    requirements_format: EARS
    language: ja
    include_examples: true

# 変更履歴
changelog:
  - version: "1.2"
    date: 2024-11-22T15:30:00Z
    changes:
      - 会議2の内容を反映
      - 保留項目4件追加
  
  - version: "1.0"
    date: 2024-11-22T14:00:00Z
    changes:
      - 初版作成
```

---

### 4.2 ubiquitous_language.md

**役割:** ドメインの用語辞書（開発中に常に参照）

**フォーマット:**

```markdown
# ユビキタス言語辞書

最終更新: 2024-11-22
コンテキスト: 注文管理、在庫管理

---

## 注文 (Order)

**定義**
顧客からの購入意思表示。複数の商品と支払い情報を含む。

**同義語・別名**
- オーダー
- 購入申込

**状態**
Draft → Confirmed → Paid → Shipped → Completed → (Cancelled)

**関連用語**
- OrderItem（注文明細）
- Payment（支払い）
- InventoryReservation（在庫引き当て）

**出典**
meeting.md (L.15-23)

---

## 注文確定 (Order Confirmation)

**定義**
顧客がカートから正式な注文へ移行する行為。この時点で在庫引き当てが発生。

**タイミング**
支払い前

**トリガー**
顧客が「注文確定」ボタンをクリック

**出典**
meeting.md (L.18)

---

## 在庫引き当て (Inventory Reservation)

**定義**
特定の注文のために在庫を確保する行為。他の顧客は引き当て済み在庫を購入できない。

**タイミング**
注文確定時（支払い前）

**解放条件**
- 自動キャンセル発生時
- 手動キャンセル時
- 出荷完了時（在庫から減算）

**出典**
meeting.md (L.18, L.25)

---

## 支払いタイムアウト (Payment Timeout)

**定義**
注文確定から一定時間内に支払いが完了しない状態。

**時間**
15分

**結果**
自動キャンセルが発生

**出典**
meeting.md (L.20)

---

## 自動キャンセル (Auto Cancellation)

**定義**
支払いタイムアウト時にシステムが自動的に注文を無効化する処理。

**トリガー**
注文確定から15分経過

**影響**
- 注文ステータス → Cancelled
- 在庫引き当て → 即座に解放
- 顧客への通知（要確認）

**出典**
meeting.md (L.20, L.25)

---

## 索引

### あ行
- 在庫引き当て (Inventory Reservation)
- オーダー → 注文 (Order)

### か行
- 自動キャンセル (Auto Cancellation)

### さ行
- 支払いタイムアウト (Payment Timeout)
- 注文 (Order)
- 注文確定 (Order Confirmation)

---

## 統計

- 総用語数: 5
- コンテキスト数: 2
- 最終更新: 2024-11-22
```

---

### 4.3 domain_analysis.md

**役割:** 分析状況と不明点の可視化

**フォーマット:**

```markdown
# ドメイン分析レポート

生成日時: 2024-11-22 14:30
分析対象: meeting.md
分析バージョン: v1

---

## 📊 理解度サマリ

```
全体的な理解度: ████████░░ 78%

【詳細】
コンテキスト境界    ██████████ 95% (明確)
ライフサイクル      ████████░░ 85% (ほぼ明確)
ビジネスルール      ████████░░ 80% (主要部分のみ)
統合パターン        ██████░░░░ 60% (推測含む)
例外処理            ████░░░░░░ 45% (不明点多数)
非機能要件          ██░░░░░░░░ 20% (ほぼ未定義)
```

---

## 🎯 コンテキスト理解度

### 注文管理コンテキスト
**理解度: ████████░░ 85%**

**明確な部分:**
✅ 注文のライフサイクル
✅ 在庫引き当てのタイミング
✅ 自動キャンセルの条件

**不明な部分:**
❓ 部分出荷の可否
❓ 注文変更の可否
❓ 返品・交換フロー

### 在庫管理コンテキスト
**理解度: ██████░░░░ 65%**

**明確な部分:**
✅ 引き当て・解放のタイミング

**不明な部分:**
❓ 在庫不足時の処理
❓ 複数倉庫の扱い
❓ 予約在庫の優先順位

---

## 📋 発見された情報

### ユビキタス言語
✅ 5個の用語を定義
📄 詳細: ubiquitous_language.md を参照

### ビジネスルール
✅ 3個のルールを特定

1. 在庫引当は注文確定時（支払い前）
2. 支払いタイムアウトは15分
3. キャンセル時は即座に在庫解放

### コンテキスト境界
✅ 2個のコンテキストを推測

- 注文管理コンテキスト
- 在庫管理コンテキスト

---

## ⚠️ 不明な点（優先度順）

### 🔴 HIGH（実装前に必須）

1. **在庫不足時の処理**
   - 現在の情報: なし
   - 影響範囲: 注文確定処理
   - 確認事項: 
     - 在庫不足の場合、注文確定を拒否？
     - 一部商品のみ在庫不足の場合は？
     - 待機キュー的な機能は必要？

2. **部分出荷の可否**
   - 現在の情報: なし
   - 影響範囲: 出荷プロセス
   - 確認事項:
     - 複数商品を別々に出荷可能？
     - 部分出荷時の支払いは？
     - 在庫引き当ての扱いは？

### 🟡 MEDIUM（早めに確認）

3. **注文変更の可否**
   - 現在の情報: なし
   - 影響範囲: 注文確定後の処理
   - 確認事項:
     - 支払い前に数量変更可能？
     - 商品追加・削除は？
     - 変更時の在庫引き当て再計算は？

4. **通知機能**
   - 現在の情報: なし
   - 影響範囲: ユーザー体験
   - 確認事項:
     - 自動キャンセル時にメール通知？
     - 支払い期限前のリマインダー？

### 🟢 LOW（後でも可）

5. **注文履歴の保持期間**
6. **同時注文の上限**
7. **キャンセル回数の制限**

---

## 📈 次回の分析で改善すべき点

- [ ] 例外処理のパターンを明確化
- [ ] 統合パターンの確認
- [ ] 非機能要件（性能、セキュリティ）のヒアリング
- [ ] ユーザーストーリーの具体化

---

## 🔄 更新履歴

### v1 (2024-11-22 14:30)
- 初回分析
- meeting.md から情報抽出
- 理解度: 78%
```

---

### 4.4 examples.md

**役割:** 実装時の具体的な参考資料

**フォーマット:**

```markdown
# ドメイン事例集

実装時の参考となる具体的なシナリオと例外ケースをまとめたドキュメント

最終更新: 2024-11-22

---

## 正常系シナリオ

### シナリオ1: 通常の注文フロー

**前提条件**
- 商品A: 在庫10個
- 商品B: 在庫5個

**ステップ**
1. 顧客が商品A（数量2）、商品B（数量1）をカートに追加
2. 顧客が「注文確定」をクリック
3. システムが在庫を引き当て
   - 商品A: 10 → 8（利用可能）
   - 商品B: 5 → 4（利用可能）
4. 注文ステータス: Draft → Confirmed
5. 顧客が5分後にクレジットカードで支払い
6. 注文ステータス: Confirmed → Paid
7. 3日後に出荷
8. 注文ステータス: Paid → Shipped → Completed

**結果の在庫**
- 商品A: 8個
- 商品B: 4個

---

### シナリオ2: 支払いタイムアウト

**前提条件**
- 商品A: 在庫3個

**ステップ**
1. 顧客が商品A（数量2）をカートに追加
2. 顧客が「注文確定」をクリック
3. システムが在庫を引き当て
   - 商品A: 3 → 1（利用可能）
4. 注文ステータス: Draft → Confirmed
5. 15分経過（支払いなし）
6. システムが自動キャンセルを実行
   - 注文ステータス: Confirmed → Cancelled
   - 在庫を解放: 商品A: 1 → 3
7. （要確認）顧客にメール通知

**結果の在庫**
- 商品A: 3個（元に戻る）

---

## 例外系シナリオ

### 例外1: 在庫不足（要確認）

**前提条件**
- 商品A: 在庫2個

**ステップ**
1. 顧客が商品A（数量3）をカートに追加
2. 顧客が「注文確定」をクリック
3. システムが在庫をチェック
   - 在庫不足を検出

**⚠️ 不明点: この後の処理が未定義**

**想定される選択肢:**
- A. 注文確定を拒否、エラーメッセージ表示
- B. 利用可能分（2個）のみ確定、残りは取り消し
- C. 在庫復活を待つキュー登録

**確認が必要**

---

## データ例

### 注文データの例

```json
{
  "order_id": "ORD-20241122-001",
  "status": "Confirmed",
  "customer_id": "CUST-12345",
  "items": [
    {
      "product_id": "PROD-A",
      "product_name": "商品A",
      "quantity": 2,
      "unit_price": 1000,
      "subtotal": 2000
    }
  ],
  "total": 3500,
  "confirmed_at": "2024-11-22T14:00:00Z",
  "payment_deadline": "2024-11-22T14:15:00Z",
  "inventory_reservations": [
    {
      "product_id": "PROD-A",
      "quantity": 2,
      "reserved_at": "2024-11-22T14:00:00Z"
    }
  ]
}
```

---

## 実装時の注意点

### タイマー処理
- 15分のタイムアウト管理が必要
- 実装方式: cron? バックグラウンドジョブ? TTL?

### トランザクション境界
- 注文確定 + 在庫引き当ては同一トランザクション
- ロールバック時の考慮

### 同時実行制御
- 在庫引き当ての競合対策
- 楽観的ロック or 悲観的ロック

---

## 用語の使用例

### ❌ 避けるべき表現
- 「注文を作る」 → 曖昧
- 「在庫を減らす」 → 引き当てか確定か不明
- 「キャンセルする」 → 手動か自動か不明

### ✅ 推奨表現
- 「注文を確定する (confirm)」
- 「在庫を引き当てる (reserve)」
- 「在庫を解放する (release)」
- 「自動キャンセルを実行する (auto-cancel)」
- 「手動キャンセルを実行する (manually cancel)」
```

---

## 5. 技術仕様

### 5.1 技術スタック

```typescript
// MVP
- Runtime: Node.js 20+ / Deno 2.0
- Language: TypeScript
- AI: Anthropic Claude API (Sonnet 4)
- Format: YAML (js-yaml), Markdown
- Package Manager: npm / pnpm
```

### 5.2 依存関係

```json
{
  "dependencies": {
    "@anthropic-ai/sdk": "^0.27.0",
    "yaml": "^2.3.4"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.3.0",
    "tsx": "^4.7.0"
  }
}
```

### 5.3 ディレクトリ構造

```
dd-kit/
├── src/
│   ├── analyzer.ts              # メインロジック
│   ├── generators/
│   │   ├── spec-yaml.ts         # domain-spec.yaml生成
│   │   ├── ubiquitous-language.ts
│   │   ├── domain-analysis.ts
│   │   └── examples.ts
│   ├── types.ts                 # 型定義
│   └── prompts/                 # プロンプトテンプレート
│       ├── analyze.txt
│       ├── ubiquitous-language.txt
│       ├── domain-analysis.txt
│       └── examples.txt
│
├── examples/                    # サンプル
│   └── meeting.md
│
├── package.json
├── tsconfig.json
└── README.md
```

---

## 6. 実装仕様

### 6.1 型定義

```typescript
// src/types.ts

// ドメイン分析結果
export interface AnalysisResult {
  terms: Term[]
  rules: BusinessRule[]
  contexts: BoundedContext[]
  questions: Question[]
  contradictions: Contradiction[]
  understandingScore: UnderstandingScore
}

// 用語
export interface Term {
  term: string
  definition: string
  aliases?: string[]
  lifecycle?: string[]
  relatedTerms?: string[]
  source: string
  confidence: number
}

// ビジネスルール
export interface BusinessRule {
  rule: string
  type: 'invariant' | 'constraint' | 'policy'
  source: string
  confidence: number
}

// 境界付けられたコンテキスト
export interface BoundedContext {
  name: string
  responsibilities: string[]
  relationships: ContextRelationship[]
  confidence: number
}

export interface ContextRelationship {
  targetContext: string
  type: 'customer-supplier' | 'partnership' | 'shared-kernel' | 'anticorruption-layer'
}

// 質問
export interface Question {
  id: string
  question: string
  priority: 'high' | 'medium' | 'low'
  category: 'boundary' | 'lifecycle' | 'invariant' | 'integration'
  context: string
  blocking: boolean
}

// 矛盾
export interface Contradiction {
  issue: string
  sources: string[]
  description: string
}

// 理解度スコア
export interface UnderstandingScore {
  overall: number
  contextBoundaries: number
  lifecycle: number
  businessRules: number
  integrationPatterns: number
  exceptionHandling: number
  nonFunctional: number
}

// domain-spec.yaml
export interface DomainSpec {
  domain_name: string
  created_at: string
  updated_at: string
  language: string
  phase: 'initialized' | 'analyzing' | 'analysis-completed' | 'spec-generated'
  version: string
  sources: Source[]
  understanding: Understanding
  approvals: Approvals
  approval_gate: ApprovalGate
  next_steps: NextSteps
  cc_sdd: CCSSDConfig
  changelog: ChangelogEntry[]
}

export interface Source {
  file: string
  type: 'meeting_notes' | 'requirements_doc' | 'other'
  analyzed_at: string
  participants?: string[]
}

export interface Understanding {
  overall: number
  context_boundaries: number
  lifecycle: number
  business_rules: number
  integration_patterns: number
  exception_handling: number
  non_functional: number
  notes?: string
}

export interface Approvals {
  ubiquitous_language: ApprovalCategory
  business_rules: ApprovalCategory
  context_boundaries: ApprovalCategory
}

export interface ApprovalCategory {
  generated: boolean
  approved: number
  pending: number
  total: number
  approval_rate: number
  approved_items: ApprovedItem[]
  pending_items: PendingItem[]
}

export interface ApprovedItem {
  term?: string
  rule?: string
  context?: string
  approved_by: string
  approved_at: string
  note?: string
}

export interface PendingItem {
  term?: string
  rule?: string
  context?: string
  reason: string
  candidates?: string[]
  priority: 'high' | 'medium' | 'low'
  blocking: boolean
  asked_at: string
  deadline?: string
  dependency?: string
}

export interface ApprovalGate {
  threshold: number
  current_rate: number
  passed: boolean
  blocking_items: BlockingItem[]
}

export interface BlockingItem {
  category: string
  item: string
  impact: string
}

export interface NextSteps {
  immediate: ActionItem[]
  soon?: ActionItem[]
  later?: ActionItem[]
}

export interface ActionItem {
  action: string
  description: string
  priority: 'high' | 'medium' | 'low'
  blocking: boolean
  method?: string
  deadline?: string
}

export interface CCSSDConfig {
  compatible: boolean
  ready_for_spec_generation: boolean
  target_specs: TargetSpec[]
  format: SpecFormat
}

export interface TargetSpec {
  name: string
  type: 'context' | 'aggregate' | 'service'
  status: 'waiting_approval' | 'ready' | 'generated'
}

export interface SpecFormat {
  requirements_format: 'EARS' | 'user-story' | 'other'
  language: string
  include_examples: boolean
}

export interface ChangelogEntry {
  version: string
  date: string
  changes: string[]
}
```

---

### 6.2 メイン実装

```typescript
// src/analyzer.ts

import Anthropic from '@anthropic-ai/sdk'
import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'
import yaml from 'yaml'
import type { AnalysisResult, DomainSpec } from './types'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!
})

export async function analyzeDocuments(
  files: string[],
  domainName: string
): Promise<void> {
  console.log('🧠 ドキュメントを分析中...\n')
  
  // 1. ファイル読み込み
  const contents = files.map(file => ({
    file,
    content: readFileSync(file, 'utf-8')
  }))
  
  // 2. AI分析
  const analysis = await runAnalysis(contents)
  
  // 3. ドキュメント生成
  await generateDocuments(domainName, analysis, files)
  
  console.log('\n✅ 分析完了')
  console.log('   生成されたファイル:')
  console.log('   - .domain/domain-spec.yaml')
  console.log('   - .domain/analysis/ubiquitous_language.md')
  console.log('   - .domain/analysis/domain_analysis.md')
  console.log('   - .domain/analysis/examples.md')
}

async function runAnalysis(
  contents: Array<{ file: string; content: string }>
): Promise<AnalysisResult> {
  
  const allContent = contents
    .map(c => `# ファイル: ${c.file}\n\n${c.content}`)
    .join('\n\n---\n\n')
  
  const prompt = `
以下の議事録からドメイン駆動設計の観点で情報を抽出してください。

# 議事録
${allContent}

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
      "source": "出典",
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
      "responsibilities": ["責務"],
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
      "context": "背景",
      "blocking": true
    }
  ],
  "contradictions": [
    {
      "issue": "矛盾の内容",
      "sources": ["出典1", "出典2"],
      "description": "詳細"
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
  `
  
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 8000,
    messages: [{ role: 'user', content: prompt }]
  })
  
  const text = response.content[0].text
  // JSONを抽出（マークダウンのコードブロックを除去）
  const jsonText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
  
  return JSON.parse(jsonText)
}

async function generateDocuments(
  domainName: string,
  analysis: AnalysisResult,
  sourceFiles: string[]
): Promise<void> {
  
  // ディレクトリ作成
  mkdirSync('.domain/analysis', { recursive: true })
  mkdirSync('.domain/sources', { recursive: true })
  
  // 1. domain-spec.yaml
  const spec = generateDomainSpec(domainName, analysis, sourceFiles)
  const specYaml = yaml.stringify(spec, { lineWidth: 0, indent: 2 })
  const header = `# ドメイン分析メタデータ\n# このファイルはドメイン理解の状態を管理します\n\n`
  writeFileSync('.domain/domain-spec.yaml', header + specYaml)
  
  // 2. ubiquitous_language.md
  const ubiquitousLanguage = await generateUbiquitousLanguage(analysis)
  writeFileSync('.domain/analysis/ubiquitous_language.md', ubiquitousLanguage)
  
  // 3. domain_analysis.md
  const domainAnalysis = await generateDomainAnalysis(analysis)
  writeFileSync('.domain/analysis/domain_analysis.md', domainAnalysis)
  
  // 4. examples.md
  const examples = await generateExamples(analysis)
  writeFileSync('.domain/analysis/examples.md', examples)
}

function generateDomainSpec(
  domainName: string,
  analysis: AnalysisResult,
  sourceFiles: string[]
): DomainSpec {
  
  const now = new Date().toISOString()
  
  // 承認率計算
  const totalItems = analysis.terms.length + analysis.rules.length + analysis.contexts.length
  const approvedItems = 0 // 初回は未承認
  const approvalRate = totalItems > 0 ? (approvedItems / totalItems) * 100 : 0
  
  return {
    domain_name: domainName,
    created_at: now,
    updated_at: now,
    language: 'ja',
    phase: 'analysis-completed',
    version: '1.0',
    sources: sourceFiles.map(file => ({
      file,
      type: 'meeting_notes',
      analyzed_at: now
    })),
    understanding: {
      overall: analysis.understandingScore.overall,
      context_boundaries: analysis.understandingScore.contextBoundaries,
      lifecycle: analysis.understandingScore.lifecycle,
      business_rules: analysis.understandingScore.businessRules,
      integration_patterns: analysis.understandingScore.integrationPatterns,
      exception_handling: analysis.understandingScore.exceptionHandling,
      non_functional: analysis.understandingScore.nonFunctional
    },
    approvals: {
      ubiquitous_language: {
        generated: true,
        approved: 0,
        pending: analysis.terms.length,
        total: analysis.terms.length,
        approval_rate: 0,
        approved_items: [],
        pending_items: analysis.terms.map(t => ({
          term: t.term,
          reason: '初回生成、確認待ち',
          priority: 'medium',
          blocking: false,
          asked_at: now
        }))
      },
      business_rules: {
        generated: true,
        approved: 0,
        pending: analysis.rules.length,
        total: analysis.rules.length,
        approval_rate: 0,
        approved_items: [],
        pending_items: analysis.rules.map(r => ({
          rule: r.rule,
          reason: '初回生成、確認待ち',
          priority: 'medium',
          blocking: false,
          asked_at: now
        }))
      },
      context_boundaries: {
        generated: true,
        approved: 0,
        pending: analysis.contexts.length,
        total: analysis.contexts.length,
        approval_rate: 0,
        approved_items: [],
        pending_items: analysis.contexts.map(c => ({
          context: c.name,
          reason: '初回生成、確認待ち',
          priority: 'medium',
          blocking: false,
          asked_at: now
        }))
      }
    },
    approval_gate: {
      threshold: 80,
      current_rate: Math.round(approvalRate),
      passed: approvalRate >= 80,
      blocking_items: analysis.questions
        .filter(q => q.blocking)
        .map(q => ({
          category: q.category,
          item: q.question,
          impact: '実装に影響'
        }))
    },
    next_steps: {
      immediate: analysis.questions
        .filter(q => q.priority === 'high' && q.blocking)
        .map(q => ({
          action: q.id,
          description: q.question,
          priority: 'high',
          blocking: true
        }))
    },
    cc_sdd: {
      compatible: true,
      ready_for_spec_generation: approvalRate >= 80,
      target_specs: [
        {
          name: domainName,
          type: 'context',
          status: 'waiting_approval'
        }
      ],
      format: {
        requirements_format: 'EARS',
        language: 'ja',
        include_examples: true
      }
    },
    changelog: [
      {
        version: '1.0',
        date: now,
        changes: ['初版作成']
      }
    ]
  }
}

async function generateUbiquitousLanguage(
  analysis: AnalysisResult
): Promise<string> {
  
  const prompt = `
以下の分析結果から、ユビキタス言語辞書をMarkdown形式で生成してください。

# 分析結果
${JSON.stringify(analysis, null, 2)}

# フォーマット
- 各用語ごとにセクションを作成
- 定義、同義語、状態遷移、関連用語、出典を含める
- 最後に索引を追加
- 読みやすく、実装時に参照しやすい形式で

Markdownで出力してください。
  `
  
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 6000,
    messages: [{ role: 'user', content: prompt }]
  })
  
  return response.content[0].text
}

async function generateDomainAnalysis(
  analysis: AnalysisResult
): Promise<string> {
  
  const prompt = `
以下の分析結果から、ドメイン分析レポートをMarkdown形式で生成してください。

# 分析結果
${JSON.stringify(analysis, null, 2)}

# フォーマット
- 理解度サマリ（プログレスバー付き）
- コンテキストごとの理解度
- 発見された情報のサマリ
- 不明な点（優先度順）
- 次回改善すべき点

視覚的にわかりやすく、Markdownで出力してください。
  `
  
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 6000,
    messages: [{ role: 'user', content: prompt }]
  })
  
  return response.content[0].text
}

async function generateExamples(
  analysis: AnalysisResult
): Promise<string> {
  
  const prompt = `
以下の分析結果から、実装時の参考となる事例集をMarkdown形式で生成してください。

# 分析結果
${JSON.stringify(analysis, null, 2)}

# 含めるべき内容
- 正常系シナリオ（具体的なステップ）
- 例外系シナリオ（不明点も含む）
- データ例（JSON形式）
- 実装時の注意点
- 用語の使用例

実装時に役立つ形式で、Markdownで出力してください。
  `
  
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 6000,
    messages: [{ role: 'user', content: prompt }]
  })
  
  return response.content[0].text
}

// CLI実行
if (import.meta.main) {
  const args = process.argv.slice(2)
  
  if (args.length < 2) {
    console.error('使い方: npx tsx analyzer.ts <domain-name> <file1.md> [file2.md...]')
    process.exit(1)
  }
  
  const [domainName, ...files] = args
  
  await analyzeDocuments(files, domainName)
}
```

---

## 7. コマンド体系

### 7.1 基本コマンド

```bash
# 議事録から分析
npx tsx src/analyzer.ts <domain-name> <file1.md> [file2.md...]

# 例
npx tsx src/analyzer.ts order-management meeting_20241120.md meeting_20241122.md
```

### 7.2 将来のコマンド（Phase 2以降）

```bash
# 状態確認
/domain status

# 承認
/domain approve <category> <item>

# 仕様書生成（承認率80%以上）
/domain to-spec
```

---

## 8. フロー図

### 8.1 全体フロー

```
┌─────────────────┐
│  議事録         │
│  meeting.md     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ dd-kit│
│  analyze        │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ 生成                                │
│ - domain-spec.yaml                  │
│ - ubiquitous_language.md            │
│ - domain_analysis.md                │
│ - examples.md                       │
└────────┬────────────────────────────┘
         │
         ▼
┌─────────────────┐
│ 人間がレビュー  │
│ 承認・修正      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 承認率 >= 80%?  │
└────────┬────────┘
         │ Yes
         ▼
┌─────────────────┐
│ 仕様書生成      │
│ requirements.md │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    cc-sdd       │
│ spec-design     │
│ spec-tasks      │
│ spec-impl       │
└─────────────────┘
```

### 8.2 承認フロー

```
┌──────────────┐
│ 初回分析     │
│ 承認率: 0%   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ レビュー     │
│ 不明点確認   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ 承認作業     │
│ 承認率: 67%  │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ 追加確認     │
│ 承認率: 85%  │
└──────┬───────┘
       │ >= 80%
       ▼
┌──────────────┐
│ 仕様書生成   │
│ 可能         │
└──────────────┘
```

---

## 9. cc-sddとの連携

### 9.1 ワークフロー統合

```
dd-kit              cc-sdd
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. 議事録分析
   ↓
2. ドメインモデル生成
   ↓
3. 承認（80%以上）
   ↓
4. requirements.md生成 → 5. /kiro:spec-design
                              ↓
                          6. /kiro:spec-tasks
                              ↓
                          7. /kiro:spec-impl
```

### 9.2 フォーマット互換性

dd-kitが生成する仕様書は、cc-sddの`requirements.md`と互換性を持つ：

- ✅ EARS形式サポート
- ✅ コンテキスト構造
- ✅ ユビキタス言語
- ✅ ビジネスルール

---

## 10. 実装優先度

### Phase 1: MVP（1週間）

**目標:** 基本的な分析機能

- ✅ analyzer.ts実装
- ✅ 4つのドキュメント生成
  - domain-spec.yaml
  - ubiquitous_language.md
  - domain_analysis.md
  - examples.md
- ✅ 基本的なCLI

**検証項目:**
- Claude APIの精度
- 生成ドキュメントの品質
- 実用性

### Phase 2: 承認機能（1週間）

**目標:** 承認フローの実装

- [ ] 承認コマンド実装
- [ ] domain-spec.yamlの更新
- [ ] 承認率の再計算
- [ ] 状態確認コマンド

### Phase 3: 仕様書生成（1週間）

**目標:** cc-sdd連携

- [ ] EARS形式の仕様書生成
- [ ] cc-sddディレクトリ構造の作成
- [ ] requirements.md生成

### Phase 4: UI改善（将来）

- [ ] インタラクティブなCLI
- [ ] Web UI
- [ ] リアルタイムフィードバック

---

## 補足資料

### A. プロンプト設計のポイント

1. **構造化された出力**
   - JSON形式で統一
   - confidence（確信度）を含める
   
2. **段階的な深掘り**
   - 一度に全部ではなく、カテゴリごとに生成
   
3. **コンテキスト効率**
   - 長い議事録は要約してから詳細分析

### B. エラーハンドリング

```typescript
try {
  const analysis = await runAnalysis(contents)
} catch (error) {
  if (error.message.includes('rate_limit')) {
    console.error('API制限に達しました。しばらく待ってから再試行してください。')
  } else {
    console.error('分析中にエラーが発生しました:', error)
  }
  process.exit(1)
}
```

### C. テストケース

```typescript
// 簡易テスト
describe('analyzer', () => {
  it('should extract terms from meeting notes', async () => {
    const content = `
      議事録
      
      田中: 注文が確定したら在庫を引き当てます。
    `
    
    const result = await runAnalysis([{ file: 'test.md', content }])
    
    expect(result.terms).toContainEqual(
      expect.objectContaining({
        term: '注文',
        definition: expect.any(String)
      })
    )
  })
})
```

---

## 開発開始のチェックリスト

- [ ] Node.js 20+インストール
- [ ] Anthropic APIキー取得
- [ ] プロジェクト初期化（`npm init`）
- [ ] 依存関係インストール
- [ ] `src/analyzer.ts`作成
- [ ] サンプル議事録で動作確認
- [ ] ドキュメント生成確認
- [ ] domain-spec.yaml検証

---

## 参考資料

- **cc-sdd**: https://github.com/gotalab/cc-sdd
- **DDD参考**: エリック・エヴァンスのドメイン駆動設計
- **EARS形式**: Easy Approach to Requirements Syntax
- **Claude API**: https://docs.anthropic.com/

---

**以上で設計資料は完成です。この資料を元に開発を進めてください！**
