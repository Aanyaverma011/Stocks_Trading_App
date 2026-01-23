import React from 'react'


function Pricing() {
  return (
    <div className='container mt-5 mb-5'>
      <div className='row align-items-center mb-5'>
        
        <div className='col-6 mt-5'>
          <h1 className='mb-4 fs-2'>Unbeatable pricing</h1>
          <p className='text-muted'>
            We pioneered the concept of discount broking and price transparency in India.
            Flat fees and no hidden charges.
          </p>
          <a href='' style={{ textDecoration: "none", fontWeight: "500" }}>
            See pricing <i className="fa-solid fa-arrow-right ms-1"></i>
          </a>
        </div>

        <div className='col-6 mt-5'>
          <div className='row g-3'>

            <div className='col-4'>
              <div className='pricing-box'>
                <img src='media/images/pricing-eq.svg' alt='' />
                <p>Free account opening</p>
              </div>
            </div>

            <div className='col-4'>
              <div className='pricing-box'>
                <img src='media/images/pricing-eq.svg' alt='' />
                <p>Free equity delivery and direct mutual funds</p>
              </div>
            </div>

            <div className='col-4'>
              <div className='pricing-box'>
                <img src='media/images/other-trades.svg' alt='' />
                <p>Intraday and F&O</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;
