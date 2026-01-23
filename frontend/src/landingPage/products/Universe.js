import React from 'react'

function Universe() {
    return ( 
        <div className="container mt-5">
  <div className="row text-center">
<h1>The Zerodha Universe</h1>
<p>Extend your trading and investment experience even further with our partner platforms</p>
 </div>

<div className='row text-center p-5 mt-5'>
<div className='col-4'>
<img src='media/images/zerodhafundhouse 2.png' alt='fundhouse' style={{width:"60%"}}></img>
<p className='text-muted text-small'>Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
</div>
<div className='col-4'>
    <img src='media/images/sensibullLogo.svg' alt='sensibull' style={{width:"60%"}}></img>
<p className='text-muted text-small'>Options trading platform that lets you create strategies, analyze positions, and examine data points like open interests, FII/DII and more.</p>
</div>
<div className='col-4'>
    <img src='media/images/streakLogo.png' alt='streak' style={{width:"60%"}}></img>
<p className='text-muted text-small'>Systematic trading platform that allows you to create and backtest strategies without coding.</p>
</div>
</div>
<div className='row text-center p-5'>
<div className='col-4'>
    <img src='media/images/smallcaseLogo.png' alt='smallcase' style={{width:"60%"}}></img>
<p className='text-muted text-small'>Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.</p>
</div>
<div className='col-4'>
    <img src='media/images/tijori.svg' alt='tijori' style={{width:"60%"}}></img>
<p className='text-muted text-small'>Investment research platform that offers detailed insights on stocks, sectors, supply chains and more.</p>
</div>
<div className='col-4'>
    <img src='media/images/dittoLogo.png' alt='ditto' style={{width:"60%"}}></img>
<p className='text-muted text-small'>Personalized advice on life and health insurance. No spam and no mis-selling.</p>
</div>
</div>

<div className='row'>

</div>
 </div>

     );
}

export default Universe;