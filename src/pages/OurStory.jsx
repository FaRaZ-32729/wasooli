import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FeatureBanner from '../components/features/FeatureBanner'
import StoryContent from '../components/StoryContent'


const OurStory = () => {
    return (
        <>
            <Navbar />
            <FeatureBanner comp="How We Are" />
            <StoryContent/>
            <Footer />
        </>
    )
}

export default OurStory