# LA TRIP 2026 — 旅のしおり

2026年9月4日〜6日、ロサンゼルス2泊（ドジャース2試合）の旅程サイト。
ビルド不要の静的サイト（HTML / CSS / Vanilla JS、外部ライブラリなし）。

## 構成

- `public/index.html` — 全セクション（ヒーロー / ルール / 金 9/4 / 土 9/5 / 買い物 / 球場 / 持ち物）
- `public/style.css` — モバイルファースト（320px〜）。ライトテーマ固定。
- `public/app.js` — 持ち物チェックの localStorage 永続化、出発カウントダウン、タブバーの現在地表示

## ローカルで動かす

```bash
python3 -m http.server 8000 --directory public
```

## デプロイ

Cloudflare（静的アセット）でホスティング。

```bash
npx wrangler deploy -c la-trip-2026/wrangler.jsonc
```

リポジトリ直下の `wrangler.jsonc`（stopwatch-web）とは別プロジェクトとして扱う。
