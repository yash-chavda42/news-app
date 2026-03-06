import React, { Component } from 'react'
import loading from './loading.mp4'

export class Spinner extends Component {
  render() {
    return (
      <div className="text-center">
        <video src={loading} autoPlay loop muted width="80"></video>
      </div>
    )
  }
}

export default Spinner
