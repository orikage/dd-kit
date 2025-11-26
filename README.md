# dd-kit

議事録からドメイン知識を自動抽出し、cc-sddの前段階となるドメインモデルを構築するツール。

## 🎯 目的

- 議事録などのドキュメントから**ユビキタス言語**を自動抽出
- **ビジネスルール**と**境界付けられたコンテキスト**の発見
- ドメイン理解度の可視化
- cc-sdd形式の仕様書生成への橋渡し

## 📦 インストール

```bash
# リポジトリをクローン
git clone <repository-url>
cd dd-kit

# 依存関係をインストール
npm install

# または
pnpm install
```

## 🔑 環境変数の設定

Anthropic APIキーが必要です：

```bash
export ANTHROPIC_API_KEY=your-api-key-here
```

## 🚀 使い方

### 基本的な使い方

```bash
# 初期化（推奨）
npx dd-kit init

# 分析実行（スラッシュコマンド）
/dd-analyze <domain-name> <meeting-file.md>

# 分析実行（CLI）
npx dd-kit <domain-name> <meeting-file.md>
```

### 例

```bash
# サンプル議事録で試す
# サンプル議事録で試す
npx dd-kit order-management examples/sample-meeting.md

# 複数の議事録を分析
# 複数の議事録を分析
npx dd-kit order-management meeting1.md meeting2.md meeting3.md
```

### 実行後

`.domain/` ディレクトリに以下のファイルが生成されます：

```
.domain/
├── domain-spec.yaml              # メタデータ（承認状況、理解度）
└── analysis/
    ├── ubiquitous_language.md    # ユビキタス言語辞書
    ├── domain_analysis.md        # 分析レポート
    └── examples.md               # 事例集
```

## 📊 生成されるドキュメント

### 1. domain-spec.yaml

ドメイン分析のメタデータ：
- 理解度スコア
- 承認状況
- ブロッキング項目
- 次のアクション
- cc-sdd連携情報

### 2. ubiquitous_language.md

ドメインの用語辞書：
- 各用語の定義
- 同義語・別名
- 状態遷移
- 関連用語
- 出典

### 3. domain_analysis.md

分析レポート：
- 理解度サマリ
- コンテキストごとの理解度
- 発見された情報
- 不明な点（優先度順）
- 次回改善点

### 4. examples.md

実装時の参考資料：
- 正常系シナリオ
- 例外系シナリオ
- データ例
- 実装時の注意点
- 用語の使用例

## 🔄 ワークフロー

```
1. 議事録作成
   ↓
2. dd-kit で分析
   npx dd-kit order-management meeting.md
   ↓
3. 生成されたドキュメントをレビュー
   - domain-spec.yaml で承認状況確認
   - 各MDファイルで内容確認
   ↓
4. 不明点を顧客に確認
   ↓
5. 承認率が80%以上になったら
   ↓
6. cc-sdd形式の仕様書生成（Phase 2で実装予定）
   ↓
7. cc-sddで実装
   /kiro:spec-design
   /kiro:spec-tasks
   /kiro:spec-impl
```

## 📖 詳細ドキュメント

完全な設計資料は `dd-kit-spec.md` を参照してください。

## 🛠 開発

### ディレクトリ構造

```
dd-kit/
├── src/
│   └── analyzer.ts              # メイン実装
├── examples/
│   └── sample-meeting.md        # サンプル議事録
├── package.json
├── tsconfig.json
└── README.md
```

### 開発モード

```bash
# ファイル変更を監視して自動実行
npm run dev
```

### ビルド

```bash
npm run build
```

## 📝 議事録の書き方のコツ

より良い分析結果を得るために：

1. **用語を明確に**
   - 「注文」「在庫引き当て」など、ドメイン固有の用語を使う
   - 曖昧な表現（「それ」「あれ」）を避ける

2. **ビジネスルールを明示**
   - 「〜の場合、〜する」という形式で記述
   - 例外条件も記載

3. **タイミングを明確に**
   - 「いつ」「どの時点で」を明記
   - 状態遷移がわかるように

4. **決定事項と未確認事項を分ける**
   - 決まったことと決まっていないことを明確に

## 🤝 cc-sddとの連携

dd-kitで生成されたドメインモデルは、cc-sddの仕様書と互換性があります：

```bash
# dd-kitで分析
npx dd-kit order-management meeting.md

# 承認完了後、cc-sddで実装（Phase 2で実装予定）
/kiro:spec-design order-management
/kiro:spec-tasks order-management
/kiro:spec-impl order-management
```

## ⚠️ 注意事項

- APIキーは環境変数で設定してください
- 大量のリクエストはAPI制限に注意
- 初回は承認率0%です（レビュー後に更新予定）

## 📚 参考資料

- [cc-sdd](https://github.com/gotalab/cc-sdd)
- [Claude API Documentation](https://docs.anthropic.com/)
- エリック・エヴァンスのドメイン駆動設計

## 📄 ライセンス

MIT

## 🚧 開発状況

### Phase 1: MVP（現在）
- ✅ 基本的な分析機能
- ✅ 4つのドキュメント生成
- ✅ domain-spec.yaml（YAML形式）

### Phase 2: 承認機能（予定）
- [ ] 承認コマンド実装
- [ ] 承認率の再計算
- [ ] 状態確認コマンド

### Phase 3: 仕様書生成（予定）
- [ ] EARS形式の仕様書生成
- [ ] cc-sdd連携

## 💡 トラブルシューティング

### APIキーエラー

```bash
❌ エラー: ANTHROPIC_API_KEY 環境変数が設定されていません
```

→ 環境変数を設定してください：
```bash
export ANTHROPIC_API_KEY=your-api-key
```

### JSON解析エラー

AIの応答がJSON形式でない場合に発生します。
→ プロンプトを調整するか、再実行してください。

### ファイルが見つからない

```bash
❌ エラー: ファイルが見つかりません: meeting.md
```

→ ファイルパスを確認してください。

## 🎉 クイックスタート

```bash
# 1. クローン
git clone <repository-url>
cd dd-kit

# 2. インストール
npm install

# 3. APIキー設定
export ANTHROPIC_API_KEY=your-key

# 4. サンプルで試す
npx dd-kit order-management examples/sample-meeting.md

# 5. 生成されたファイルを確認
cat .domain/domain-spec.yaml
cat .domain/analysis/ubiquitous_language.md
```

それでは、良いドメイン発見を！ 🚀
