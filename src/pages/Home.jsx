import React from 'react'
import HomeBanner from './home/HomeBanner'
import HomeAbout from './home/HomeAbout'
import HomeTestimonials from './home/HomeTestimonials'
import HomeBlog from './home/HomeBlog'
// import OurBenefits from './home/OurBenefits'
// import WhyChoose from './home/WhyChoose'
// import FreshJourney from './home/FreshJourney'
// import OurCertificate from './home/OurCertificate'
import Product from './product/Product'
// import HomeGallery from './home/HomeGallery'
// import Uses from './home/Uses'
import HomeVideo from './home/HomeVideo'
import OurProducts from './home/OurProducts'
import DirectorsMessage from './about/DirectorsMessage'
import HomeGallery from './home/HomeGallery'
import TestimonialsSection from './about/TestimonialsSection'
import DivineEnergy from './home/DivineEnergy'
import MargaretDrummond from './home/MargaretDrummond'
import FlavioAmmendola from './home/FlavioAmmendola'
import HelgeMarthinussen from './home/HelgeMarthinussen'
import RetreatPricing from './home/RetreatPricing'



const Home = () => {
  return (
    <>
      <div style={{ overflow: "hidden" }}>
        <HomeBanner />
        <HomeBlog />
        {/* <Uses /> */}
        {/* <OurProducts /> */}
        <DirectorsMessage />
        <RetreatPricing />
        <HomeAbout />
        {/* <Product /> */}

        <DivineEnergy />
        <MargaretDrummond />
        <HelgeMarthinussen />
        <HomeVideo />
        {/* <OurBenefits /> */}
        {/* <WhyChoose /> */}
        {/* <HomeGallery /> */}
        {/* <FreshJourney /> */}
        {/* <OurCertificate /> */}
        <FlavioAmmendola />
        <TestimonialsSection />


      </div>






    </>
  )
}

export default Home