import { useState, useEffect } from "react";
import { fetchNews } from "../services/NewsService";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews()
      .then((data) => {
        setArticles(data.articles || []);
      })
      .catch((err) => {
        console.error("Error fetching news", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Latest News</h2>

      {loading ? (
        <p>Loading articles…</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {articles.slice(0, 9).map((article) => (
            <div
              key={article.url}
              className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition"
            >
              {article.urlToImage && (
                <img
                  src={article.urlToImage}
                  alt={article.title}
                  
                  className="w-full h-48 object-cover object-top"
                />
              )}
              <h3 className="font-semibold">{article.title}</h3>
              <p className="text-sm text-gray-600 mt-2">
                {article.description}
              </p>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-600 mt-2 inline-block"
              >
                Read more
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}