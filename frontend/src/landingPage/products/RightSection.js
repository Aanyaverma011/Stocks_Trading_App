import React from 'react'

function RightSection({imageURL, productName, ProductDescription, learnMore}) {
    return ( 
        <div className="container mt-5">
  <div className="row p-5 align-items-center g-5">

    <div className="col-md-7">
      <h1 className="fs-2">{productName}</h1>
      <p>{ProductDescription}</p>

      <div>
        <a
          href={learnMore}
          className="ms-5"
          style={{ textDecoration: "none" }}
        >
          Learn More <i className="fa-solid fa-arrow-right ms-1"></i>
        </a>
      </div>
    </div>
 <div className="col-md-5">
      <img src={imageURL} className="img-fluid" alt={productName} />
    </div>

  </div>
</div>
 
     );
}

export default RightSection;