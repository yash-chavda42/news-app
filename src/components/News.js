import React, { useState, useEffect } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";

const News = (props) => {

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  useEffect(() => {
    document.title = `${capitalizeFirstLetter(props.category)} - NewsMonkey`;
    fetchNews();
  }, []);

  const fetchNews = async () => {
    props.setProgress(10);

    const { country, category, pageSize, apiKey } = props;

    const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${apiKey}&page=${page}&pageSize=${pageSize}`;

    setLoading(true);

    const response = await fetch(url);
    const data = await response.json();

    setArticles(data.articles || []);
    setTotalResults(data.totalResults || 0);
    setLoading(false);

    props.setProgress(100);
  };

  const handlePrevClick = async () => {
    setPage(page - 1);
  };

  const handleNextClick = async () => {
    if (page + 1 <= Math.ceil(totalResults / props.pageSize)) {
      setPage(page + 1);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [page]);

  return (
    <div className="container my-3">

      <h2 className="text-center" style={{ margin: "35px 0px" }}>
        {capitalizeFirstLetter(props.category)} - Top Headlines
      </h2>

      {loading && <Spinner />}

      <div className="row">
        {!loading &&
          articles.map((element) => (
            <div className="col-md-4" key={element.url}>
              <NewsItem
                title={element.title ? element.title.slice(0, 45) : ""}
                description={element.description ? element.description.slice(0, 88) : ""}
                imageUrl={element.urlToImage}
                newsUrl={element.url}
                author={element.author}
                date={element.publishedAt}
              />
            </div>
          ))}
      </div>

      <div className="container d-flex justify-content-between">

        <button
          disabled={page <= 1}
          className="btn btn-dark"
          onClick={handlePrevClick}
        >
          ← Previous
        </button>

        <button
          disabled={page + 1 > Math.ceil(totalResults / props.pageSize)}
          className="btn btn-dark"
          onClick={handleNextClick}
        >
          Next →
        </button>

      </div>

    </div>
  );
};

News.defaultProps = {
  country: "us",
  pageSize: 15,
  category: "general",
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
};

export default News;