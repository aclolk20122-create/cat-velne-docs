# cat-velne Official Documents
Docusaurus 3.10.2 / HairMotion Manager v0.94

## 編集方法
- 各ページの本文：`docs/*.mdx`
- 左のナビゲーション：`sidebars.js`
- デザイン：`src/css/custom.css`
- 検索データ：`src/search-index.json`（本文を更新した場合は検索用のテキストも更新）
- サイト設定：`docusaurus.config.js`

Node.js 20以上で、このディレクトリ内から実行してください。

```sh
npm ci
npm run start
npm run build
```

ビルド後の `build/` の中身をリポジトリの main ブランチのルートへ配置してください。既存の `site-source/` と `.nojekyll` は維持します。
GitHub Pages の公開元は main / (root) に設定します。公開URLは https://aclolk20122-create.github.io/cat-velne-docs/ です。

公開用のマニュアルのみを格納し、Unityツール本体や購入者専用データはここに入れないでください。
