# CLAUDE.md

このファイルは、このリポジトリで作業する Claude Code (claude.ai/code) 向けのガイダンスです。

## プロジェクト概要

このプロジェクトは架空の教科書台帳Webアプリです。Supabase認証機能付きで、学校ごとの教材採用状況を管理します。

- **プロジェクト名**: textbook-app
- **現在の状態**: React + Vite + Supabase構成で認証・学校一覧・台帳画面を実装済み

## 技術スタック

- React
- Vite
- react-router-dom（画面遷移・未ログイン時のリダイレクト）
- Supabase（メール＋パスワード認証。`@supabase/supabase-js`）
- xlsx（SheetJS。ブラウザでのExcelアップロード・解析用。既知の脆弱性情報があるが、自分がアップロードする信頼できるファイルのみを扱う前提で採用）

## ディレクトリ構成

```
textbook-app/
├── index.html
├── vite.config.js
├── .env                        # Supabaseの接続情報（Gitでは管理しない）
├── .env.example                # .envのテンプレート（値は空、Gitで管理する）
├── src/
│   ├── main.jsx                 # エントリーポイント（BrowserRouter・AuthProviderで包む）
│   ├── App.jsx                  # ルーティング定義
│   ├── lib/
│   │   └── supabaseClient.js    # Supabaseクライアントの初期化
│   ├── contexts/
│   │   ├── AuthContext.jsx      # ログイン状態の共有、会員登録/ログイン/ログアウト処理
│   │   └── RecordsContext.jsx   # 台帳データの共有。アップロードされたExcel内容またはダミーデータをlocalStorageで管理
│   ├── components/
│   │   └── ProtectedRoute.jsx   # 未ログイン時にログイン画面へリダイレクト
│   ├── pages/
│   │   ├── Login.jsx            # ログイン画面
│   │   ├── SignUp.jsx           # 会員登録画面
│   │   ├── SchoolList.jsx       # 学校一覧画面（ボタン式）、Excelアップロードボタン、ログアウトボタン
│   │   └── SchoolLedger.jsx     # 学校ごとの教材採用台帳画面（教科名×年度のマトリクス表示）
│   └── data/
│       └── adoptionRecords.json # 教科書ダミーデータ(xlsx)をJSON化した初期表示用データ
└── 教科書ダミーデータ_出力.xlsx  # 元データ（ダミー）
```

## 画面構成・機能要件

- `/login`: メールアドレス＋パスワードでログイン
- `/signup`: メールアドレス＋パスワードで会員登録
- `/schools`: ログイン後の学校一覧画面（ボタン式）。未ログインの場合は`/login`へリダイレクト。「Excelをアップロード」ボタン・ログアウトボタンあり
- `/schools/:schoolName`: 学校ごとの教材採用台帳（教科名×年度のマトリクス表示）。未ログインの場合は`/login`へリダイレクト

## 台帳データの扱い

- 初期表示は `src/data/adoptionRecords.json`（ダミーデータ）を使う
- 学校一覧画面の「Excelをアップロード」ボタンから、ユーザーが自分のExcelファイル（「データ」シート、列: 学校名/年度/採用学年/教科名/教科書名/会社名/冊数）をアップロードすると、その内容で台帳データが置き換わる
- 「難易度」列（値: 難/易）は任意。ある場合はその教科書ごとの実際の難易度を台帳画面に反映し、無い場合は教科ごとのデフォルト値（数学Ⅰ/Ⅱ/Ⅲ→難、数学A/B→易）にフォールバックする
- アップロードした内容はブラウザの`localStorage`に保存され、次回アクセス時も保持される（サーバー側のデータベースには保存しない）
- データの読み書きは`src/contexts/RecordsContext.jsx`で一元管理する

## コーディング規約

- コメントは日本語で書く
- 変数名は英語のキャメルケース（例: `userName`）を使う

## 返答ルール

- 返答は必ず日本語で行う

## 禁止事項

- `rm -rf` コマンドは絶対に実行しない
- `.env` ファイルを読んだり変更したりしない
- `package.json` の依存パッケージを無断で変更しない
- データベースへの削除操作（DELETE文）を実行しない

## Git運用ルール

- コードを変更するたびに、変更をコミットして GitHub にプッシュする。
- コミットメッセージは変更内容が分かるように簡潔に書く。
- `.env`はGitで管理しない（`.gitignore`で除外済み）。Supabaseの接続情報は`.env.example`のようにキー名のみを共有する。

## 開発時の注意点

- Supabase接続情報（Project URL・Publishable key）は`.env`の環境変数（`VITE_SUPABASE_URL`、`VITE_SUPABASE_ANON_KEY`）経由で読み込み、コードに直接書かない。
- データは `教科書ダミーデータ_出力.xlsx` の内容を `src/data/adoptionRecords.json` としてJSON化したものを使用する。
- 新しい依存関係やビルドツールを追加する場合は、事前にユーザーに確認する。

## コマンド

- `npm install`: 依存パッケージのインストール
- `npm run dev`: 開発サーバーの起動
- `npm run build`: 本番用ビルド
