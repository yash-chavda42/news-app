import React from "react";

const NewsItem = ({ title, description, imageUrl, newsUrl, author, date }) => {

  console.log("hii");

  return (
    <div>
      <div className="card" style={{ width: "18rem" }}>
        <img
          src={
            imageUrl
              ? imageUrl
              : "https://ichef.bbci.co.uk/news/1024/branded_news/7aca/live/c2b724f0-17e8-11f1-9c51-afc92387d880.png"
          }
          className="card-img-top"
          alt="news"
        />

        <div className="card-body">
          <h5 className="card-title">{title}</h5>

          <p className="card-text">{description}</p>

          <p className="card-text">
            <small className="text-muted">
              By {author ? author : "Unknown"} on {new Date(date).toGMTString()}
            </small>
          </p>

          <a
            href={newsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-dark"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;