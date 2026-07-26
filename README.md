# Stopwatch

シンプルで高精度なオンライン・ストップウォッチ。ビルド不要の静的サイト（HTML / CSS / Vanilla JS）。

**公開URL: https://stopwatch-web.yoheiarihara.workers.dev**

## 機能

- ミリ秒（1/100秒）表示のスタート / ストップ / 再開 / リセット
- ラップ計測（区間タイムと累計タイム、最速＝緑・最遅＝オレンジをハイライト）
- キーボード操作: `Space` スタート/ストップ、`L` ラップ、`R` リセット
- ライト / ダークモード自動対応、モバイル対応

## 実装メモ

経過時間は `performance.now()` の差分で算出し、描画のみ `requestAnimationFrame` が担当する。
`setInterval` の呼び出し回数を数える実装は、非アクティブタブでのタイマー間引きによりズレるため使わない。

## ローカルで動かす

```bash
python3 -m http.server 8000
```

`http://localhost:8000` を開く。

## デプロイ

Cloudflare Workers（静的アセット）でホスティング。

```bash
npx wrangler deploy
```
