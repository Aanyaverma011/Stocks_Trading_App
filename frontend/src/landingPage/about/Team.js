import React from 'react'

function Team() {
  return (
    <div className='container'>
      <div className='p-5 mb-5'>
        <h1 className='fs-4 text-center mb-5'>People</h1>
        <div className='row'>
          <div className='col-6 text-center  mt-5'>
            <img src='media/images/nithinKamath.jpg' style={{ width: "60%", borderRadius: "50%" }}></img>
            <h5 className='mt-2'>Nithin Kamath</h5>
            <h6 className='text-muted mt-2'>Founder, CEO</h6>
          </div>
          <div className='col-6  mt-5 fs-8 p-5'>
            <p> Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
            <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
            <p>Playing basketball is his zen.</p>
            <p>Connect on <a href='' style={{ textDecoration: "none" }}>Homepage</a> / <a href='' style={{ textDecoration: "none" }}>TradingQnA</a> / <a href='' style={{ textDecoration: "none" }}>Twitter</a></p>
          </div>
        </div>
        <div className='row mt-5 mb-3'>
          <div className='col-4 text-center'>
             <img src='media/images/nikhil.jpg' style={{ width: "50%", borderRadius: "50%" }} alt='nikhil'></img>
            <h6>Nikhil Kamath</h6>
            <p className='text-muted'>Co-Founder & CFO</p>
          </div>
          <div className='col-4 text-center'>
            <img src='media/images/kailash.jpg' style={{ width: "50%", borderRadius: "50%" }} alt='nikhil'></img>
            <h6>Dr. Kailash Nadh</h6>
            <p className='text-muted'>CTO</p>
          </div>
          <div className='col-4 text-center'>
            <img src='media/images/venu.jpg' style={{ width: "50%", borderRadius: "50%" }} alt='nikhil'></img>
            <h6>Venu Madhav</h6>
            <p className='text-muted'>COO</p>
          </div>
        </div>
        <div className='row mt-3 mb-3'>
          <div className='col-4 text-center'>
          <img src='media/images/hanan.jpg' style={{ width: "50%", borderRadius: "50%" }} alt='nikhil'></img>
            <h6>Hanan Delvi</h6>
            <p className='text-muted'>CCO</p>
          </div>
          <div className='col-4 text-center'>
            <img src='media/images/seema.jpg' style={{ width: "50%", borderRadius: "50%" }} alt='nikhil'></img>
            <h6>Seema Patil</h6>
            <p className='text-muted'>Director</p>
        
          </div>
          <div className='col-4 text-center'>
            <img src='media/images/karthik.jpg' style={{ width: "50%", borderRadius: "50%" }} alt='nikhil'></img>
            <h6>Karthik Rangappa</h6>
            <p className='text-muted'>Chief of Education</p>
          </div>
        </div>

        <div className='row mt-3 mb-3'>
        <div className='col-4 text-center'>
<img src='media/images/austin.jpg' style={{ width: "50%", borderRadius: "50%" }} alt='nikhil'></img>
            <h6>Austin Prakesh</h6>
            <p className='text-muted'>Director Strategy</p>
          </div>
        <div className='col-8'> </div>
        </div>
      </div>
    </div>
  );
}

export default Team;