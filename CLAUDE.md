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
│   │   └── AuthContext.jsx      # ログイン状態の共有、会員登録/ログイン/ログアウト処理
│   ├── components/
│   │   └── ProtectedRoute.jsx   # 未ログイン時にログイン画面へリダイレクト
│   ├── pages/
│   │   ├── Login.jsx            # ログイン画面
│   │   ├── SignUp.jsx           # 会員登録画面
│   │   ├── SchoolList.jsx       # 学校一覧画面（ボタン式）、ログアウトボタン
│   │   └── SchoolLedger.jsx     # 学校ごとの教材採用台帳画面
│   └── data/
│       └── adoptionRecords.json # 教科書ダミーデータ(xlsx)をJSON化した静的データ
└── 教科書ダミーデータ_出力.xlsx  # 元データ（ダミー）
```

## 画面構成・機能要件

- `/login`: メールアドレス＋パスワードでログイン
- `/signup`: メールアドレス＋パスワードで会員登録
- `/schools`: ログイン後の学校一覧画面（ボタン式）。未ログインの場合は`/login`へリダイレクト。ログアウトボタンあり
- `/schools/:schoolName`: 学校ごとの教材採用台帳（年度・学年別の教科書採用状況）。未ログインの場合は`/login`へリダイレクト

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
