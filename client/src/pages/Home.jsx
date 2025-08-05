import React from 'react'
import Header from '../components/Header'
import HowItWorks from '../components/HowItWorks'
import Description from '../components/Description'
import Testimonials from '../components/Testimonials'
import Generatebutton from '../components/Generatebutton'

const Home = () => {
  return (
    <div>
      <Header />
      <HowItWorks />
      <Description />
      <Testimonials />
      <Generatebutton />
    </div>
  )
}

export default Home