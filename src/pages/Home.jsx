import { useState, useEffect } from "react";
import { fetchNews } from "../services/NewsService";
import StandingsTable from "../components/StandingsTable";
import TopScorers from "../components/TopScorers";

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
    <div className="max-w-6xl mx-auto mt-8 flex flex-col md:flex-row gap-6">
      
      {/* LEFT SIDE - NEWS */}
      <div className="flex-1">
        <h2 className="text-xl font-bold mb-4">Latest News</h2>

        {loading ? (
          <p>Loading articles…</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articles.slice(0, 6).map((article) => (
              <div
                key={article.url}
                className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition"
              >
                {article.urlToImage && (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-48 object-cover object-top"
                  />
                )}
                <h3 className="font-semibold mt-2">{article.title}</h3>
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

      {/* RIGHT SIDE - STANDINGS */}
      <div className="w-full md:w-1/3">
        <h2 className="text-xl font-bold mb-4">
          Premier League Standings
        </h2>

        <StandingsTable />
        <TopScorers />
      </div>

    </div>
  );
}