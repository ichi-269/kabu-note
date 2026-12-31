# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## プロジェクト概要

株の分析記事を公開する個人サイト(Astro、静的サイト)。サイトの文言と記事は日本語で書く。

ページは次の2種類。

- トップページ(ブログの概要、記事の一覧、著者プロフィール)
- 各記事のページ

## ディレクトリ構成

```
src/
├── content.config.ts   記事の frontmatter のスキーマ
├── content/posts/      記事の Markdown(template.md は新しい記事のひな形)
├── pages/              ルーティング(トップ、posts/[...id]、404)
├── layouts/            全ページ共通の枠(head、ヘッダー、フッター)
├── components/         ページ間や記事で使う表示部品(日付とタグ、目次)
├── lib/                記事の取得処理
└── styles/             global.css: 全ページ共通と色の変数、article.css: 記事本文(Markdown)
public/                 そのまま配信するファイル(favicon、robots.txt)
infra/                  AWS リソースの CloudFormation テンプレート
.github/workflows/      ビルドと公開の自動化
```

## 実装方針

- 記事は Markdown で書き、コンテンツコレクション `posts` として `src/content/posts/` に置く。ファイル名が URL(`/posts/<ファイル名>/`)になる。
- 記事の frontmatter は、タイトル、公開日、概要、タグ(業種を含む)、下書きフラグ。スキーマは `src/content.config.ts` にある。
- 下書きの記事は、本番ビルドで一覧にも個別ページにも出さない。記事の取得には `getCollection` を直接使わず、除外と並べ替えを行う `src/lib/posts.ts` の `getPosts()` を使う。
- 一覧ページはコレクションから生成し、記事へのリンクを手書きしない。
- スタイルは Astro 標準の CSS(コンポーネントの `<style>` と共通 CSS)で書く。Tailwind などの CSS フレームワークは入れない。

## コマンド

- `npx astro dev --background`: 開発サーバーを起動(`localhost:4321`)
- `npm run build`: `./dist/` にビルド
- `npm run preview`: ビルド結果をローカルで確認

テスト、リンター、フォーマッターは未導入。

## 公開

S3(非公開バケット)+ CloudFront で配信する。AWS リソースは `infra/template.yaml`(CloudFormation、スタック名 `kabu-note`、`ap-northeast-1`)で管理し、コンソールで直接変更しない。HTTPS 証明書だけは CloudFront の制約で `us-east-1` に置くため、`infra/certificate.yaml`(スタック名 `kabu-note-certificate`)に分けている。

公開 URL は `https://kabu-note.click`(Route 53 で登録)。`cloudfront.net` の URL は、CloudFront Function でこのドメインへ転送する。ドメインは `astro.config.mjs` の `site`、`public/robots.txt`、`infra/` のパラメータに書いてある。

`master` に push すると、`.github/workflows/deploy.yml` がビルドして公開する。AWS へは OIDC で接続し、アクセスキーは使わない。接続先は GitHub のリポジトリ変数 `AWS_DEPLOY_ROLE_ARN`、`S3_BUCKET`、`CLOUDFRONT_DISTRIBUTION_ID` で指定する。
