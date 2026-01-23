import React from 'react'

function LeftSection({imageURL, productName, ProductDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return ( 
      <div className="container mt-5">
  <div className="row p-5 align-items-center g-5">
    
    <div className="col-md-5">
      <img src={imageURL} className="img-fluid" alt={productName} />
    </div>

    <div className="col-md-7">
      <h1 className="fs-2">{productName}</h1>
      <p>{ProductDescription}</p>

      <div>
        <a href={tryDemo} style={{ textDecoration: "none" }}>
          Try Demo <i className="fa-solid fa-arrow-right ms-1"></i>
        </a>

        <a
          href={learnMore}
          className="ms-5"
          style={{ textDecoration: "none" }}
        >
          Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
        </a>
      </div>

      <div className="mt-3">
        <a href={googlePlay}>
          <img src="media/images/googlePlayBadge.svg" alt="Google Play" />
        </a>

        <span className="ms-3"></span>

        <a href={appStore}>
          <img src="media/images/appstoreBadge.svg" alt="App Store" />
        </a>
      </div>
    </div>

  </div>
</div>
  );
}

export default LeftSection;