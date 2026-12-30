# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## プロジェクト概要

株の分析記事を公開する個人サイト(Astro、静的サイト)。サイトの文言と記事は日本語で書く。

ページは次の2種類。

- 記事の一覧ページ
- 各記事のページ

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

S3(非公開バケット)+ CloudFront で配信する。AWS リソースは `infra/template.yaml`(CloudFormation、スタック名 `kabu-note`、`ap-northeast-1`)で管理し、コンソールで直接変更しない。

`master` に push すると、`.github/workflows/deploy.yml` がビルドして公開する。AWS へは OIDC で接続し、アクセスキーは使わない。接続先は GitHub のリポジトリ変数 `AWS_DEPLOY_ROLE_ARN`、`S3_BUCKET`、`CLOUDFRONT_DISTRIBUTION_ID` で指定する。
