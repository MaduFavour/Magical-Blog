import { fetchNews } from '@/lib/fetchNews';
import { rewriteArticle } from '@/lib/rewriteArticle';

export default async function Home() {
  const articles = await fetchNews();

  const rewrittenArticles = await Promise.all(
    articles.slice(0, 3).map(async (article) => {
      const magicalText = await rewriteArticle(article.description || article.content || article.title);
      return {
        title: article.title,
        image: article.urlToImage,
        magic: magicalText
      };
    })
  );

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-4xl font-bold">🧙 The Muggle Gazette</h1>
      {rewrittenArticles.map((item, i) => (
        <article key={i} className="p-4 border rounded shadow-md">
          <h2 className="text-xl font-semibold">{item.title}</h2>
          <p className="italic text-purple-700 whitespace-pre-wrap">{item.magic}</p>
          {item.image && (
            <img src={item.image} alt="Magic visual" className="mt-2 w-full h-auto rounded" />
          )}
        </article>
      ))}
    </main>
  );
}
