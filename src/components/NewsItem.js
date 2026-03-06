import React, { Component } from 'react'

export class NewsItem extends Component {
  constructor(){
    super();
    console.log("hii")

  }
  
  render() {
    let {title, description, imageUrl, newsUrl, author, date} = this.props;
    return (
      <div>
        <div className="card" style={{ width: "18rem" }}>
        <img src={imageUrl? imageUrl: "https://ichef.bbci.co.uk/news/1024/branded_news/7aca/live/c2b724f0-17e8-11f1-9c51-afc92387d880.png"} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">
              {description}
            </p>
            <p className="card-text"><small className="text-muted">By {author?author:"Unknown"} on {new Date(date).toGMTString()}</small></p>

            <a href={newsUrl} target='_blank' className="btn btn-sm btn-dark">
              Read More
            </a>
          </div>
        </div>
      </div>
    )
  }
}

export default NewsItem
