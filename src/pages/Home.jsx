import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HomeFeatures from '../components/HomeFeatures'
import Reviews from '../components/Reviews'
import Choice from '../components/Choice'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <HomeFeatures />
            <Reviews />
            <Choice />
            <Footer/>
            {/* <div className='mt-20'>faraz</div> */}
        </>
    )
}

export default Home