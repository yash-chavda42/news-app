import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner'
import PropTypes from 'prop-types'


export class News extends Component {

  static defaultProps = {
    country: 'us',
    pageSize: 15,
    category: 'general'
  }

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string
  }

  capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  constructor(props) {
    super(props)
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0
    }
    document.title = `${this.capitalizeFirstLetter(this.props.category)} - NewsMonkey`
  }

  fetchNews = async () => {
    this.props.setProgress(10);
    const { country, category, pageSize } = this.props
    const { page } = this.state

    const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${this.props.apiKey}&page=${page}&pageSize=${pageSize}`

    this.setState({ loading: true })

    const response = await fetch(url)
    const data = await response.json()

    this.setState({
      articles: data.articles || [],
      totalResults: data.totalResults || 0,
      loading: false
    })
    this.props.setProgress(100);
  }

  componentDidMount() {
    this.fetchNews()
  }

  handlePrevClick = () => {
    this.setState(
      prevState => ({ page: prevState.page - 1 }),
      this.fetchNews
    )
  }

  handleNextClick = () => {
    const { page, totalResults } = this.state
    const { pageSize } = this.props

    if (page + 1 <= Math.ceil(totalResults / pageSize)) {
      this.setState(
        prevState => ({ page: prevState.page + 1 }),
        this.fetchNews
      )
    }
  }

  render() {
    const { articles, loading, page, totalResults } = this.state
    const { pageSize } = this.props

    return (
      <div className="container my-3">

        <h2 className='text-center' style={{ margin: '35px 0px'}}>{this.capitalizeFirstLetter(this.props.category)} - Top Headlines</h2>

        {loading && <Spinner />}

        <div className="row">
          {!loading && articles.map((element) => (
            <div className="col-md-4" key={element.url}>
              <NewsItem
                title={element.title ? element.title.slice(0,45) : ""}
                description={element.description ? element.description.slice(0,88) : ""}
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
            onClick={this.handlePrevClick}
          >
            ← Previous
          </button>

          <button
            disabled={page + 1 > Math.ceil(totalResults / pageSize)}
            className="btn btn-dark"
            onClick={this.handleNextClick}
          >
            Next →
          </button>

        </div>

      </div>
    )
  }
}

export default News