import React from "react";
import loading from "./loading.mp4";

const Spinner = () => {
  return (
    <div className="text-center">
      <video src={loading} autoPlay loop muted width="80"></video>
    </div>
  );
};

export default Spinner;