import React, { useEffect, useState } from "react";

const News = () => {

    const [news, setNews] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchNews = async () => {

            try {

                const apiKey = import.meta.env.VITE_NEWS_API_KEY;

                const response = await fetch(
                 `https://newsdata.io/api/1/news?apikey=${apiKey}&q=government%20scheme%20india&language=en`
);

                const data = await response.json();

                if (data.results) {

                    setNews(data.results);

                } else {

                    setError("No news available.");

                }

            }

            catch (err) {

                setError("Unable to fetch news.");

            }

            finally {

                setLoading(false);

            }

        };

        fetchNews();

    }, []);


    if (loading) {

        return (

            <h2 className="text-center text-xl mt-10">

                Loading Latest News...

            </h2>

        );

    }


    if (error) {

        return (

            <h2 className="text-center text-red-600 mt-10">

                {error}

            </h2>

        );

    }


    return (

        <section className="bg-blue-50 py-12 px-10">

            <h1 className="text-4xl font-bold text-center text-blue-700 mb-10">

                Latest Government Scheme Updates

            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                {news.map((article) => (

                    <div
                        key={article.link}
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-300"
                    >

                        {article.image_url && (

                            <img
                                src={article.image_url}
                                alt={article.title}
                                className="h-48 w-full object-cover rounded-lg mb-4"
                            />

                        )}

                        <h2 className="text-xl font-bold text-blue-700">

                            {article.title}

                        </h2>

                        <p className="text-gray-600 mt-4">

                            {article.description
                                ? article.description.substring(0, 120) + "..."
                                : "No description available."}

                        </p>

                        <a
                            href={article.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                        >

                            Read More

                        </a>

                    </div>

                ))}

            </div>

        </section>

    );

};

export default News;