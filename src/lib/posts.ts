import { getCollection } from 'astro:content';

/** 記事を新しい順に返す。下書きは本番ビルドでは除外し、開発サーバーでは含める。 */
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => !import.meta.env.PROD || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
