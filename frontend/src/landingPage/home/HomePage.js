import React from 'react'
import Hero from './Hero';
import Awards from './Awards';
import Pricing from './Pricing';
import OpenAccount from '../OpenAccount';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Stats from './Stats';
import Education from './Education';


function HomePage() {
    return ( 
        <>
      
        <Hero />
        {/* <Awards /> */}
        <Stats />
        <Pricing />
        <Education />
        <OpenAccount />
    
        </>
     );
}

export default HomePage;