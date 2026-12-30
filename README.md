# kabu-note

株の分析記事を公開するブログです。決算短信などの公開資料をもとに、個別銘柄の分析や複数銘柄の比較を載せています。

公開サイト: https://d326m05il72lnl.cloudfront.net

[Astro](https://astro.build) で作った静的サイトで、AWS の S3 と CloudFront で配信しています。

## 手元で動かす

Node.js 22.23.4 以上が必要です。

```sh
npm install
npm run dev
```

http://localhost:4321 で表示できます。

| コマンド | 内容 |
| :--- | :--- |
| `npm run dev` | 開発サーバーを起動する(下書きの記事も表示される) |
| `npm run build` | 公開用のファイルを `dist/` に作る(下書きの記事は含まれない) |
| `npm run preview` | `dist/` の内容を手元で確認する |

## 記事を書く

1. `src/content/posts/template.md` を同じフォルダにコピーし、ファイル名を変える。ファイル名がそのまま URL になる(`bridgestone.md` → `/posts/bridgestone/`)。
2. 先頭の項目を埋め、本文を Markdown で書く。`##` の見出しは、記事の目次に自動で載る。
3. 公開するときに `draft` を `false` にする。

| 項目 | 必須 | 内容 |
| :--- | :--- | :--- |
| `title` | ○ | 記事のタイトル |
| `pubDate` | ○ | 公開日(例: `2026-12-30`)。一覧は新しい順に並ぶ |
| `description` | ○ | 一覧ページに表示する概要 |
| `tags` | | 業種やテーマ(例: `["建設", "決算"]`) |
| `draft` | | `true` の間は公開されない。省略すると公開される |

このリポジトリは公開されているため、下書きの記事も push すると GitHub 上では読めます。

## 公開する

`master` に push すると、GitHub Actions がビルドして公開サイトに反映します。

### AWS 環境を新しく作る場合

AWS のリソースは `infra/template.yaml`(CloudFormation)にまとめています。別のリポジトリから公開する場合は、先にテンプレートの `GitHubSubject` をそのリポジトリに合わせて変更します。

```sh
aws cloudformation deploy \
  --region ap-northeast-1 \
  --stack-name kabu-note \
  --template-file infra/template.yaml \
  --capabilities CAPABILITY_IAM
```

作成後、スタックの出力を GitHub の Settings → Secrets and variables → Actions → Variables に登録します。

| 変数名 | スタックの出力 |
| :--- | :--- |
| `AWS_DEPLOY_ROLE_ARN` | `DeployRoleArn` |
| `S3_BUCKET` | `BucketName` |
| `CLOUDFRONT_DISTRIBUTION_ID` | `DistributionId` |

## 免責事項

掲載内容は情報提供を目的としたもので、特定の銘柄の売買をすすめるものではありません。
