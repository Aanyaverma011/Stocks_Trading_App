import React from 'react'

function Hero() {
    return (
<div className='container border-top'>       
<div className='row text-center mt-4'>

            <div className='col-4'>
        
                <img src='media/images/pricing-eq.svg' alt='' style={{width: "50%"}} />
                <h4>Free equity delivery</h4>
                <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
              
            </div>

            <div className='col-4'>
             
                <img src='media/images/other-trades.svg' alt='' style={{width: "50%"}} />
                <h4>Intraday and F&O trades</h4>
                <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
              
            </div>

            <div className='col-4'>
              
                <img src='media/images/pricing-eq.svg' alt='' style={{width: "50%"}} />
                <h4>Free direct MF</h4>
                <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges</p>
          
            </div>

          </div>

</div> 
     );
}

export default Hero;