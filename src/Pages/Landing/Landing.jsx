import React from 'react'
import './LandingStyle.css'
import Header from '../../components/Header.jsx'
import Hero from '../../components/Hero.jsx'
import Mobile from '../../components/Mobile.jsx'
import Sub_Hero from '../../components/Sub_Hero.jsx'
import Footer from '../../components/Footer.jsx'

const Landing = () => {
  return (
    <div className="main_container">
      <Header />
      <Hero />
      <Mobile />
      <Sub_Hero />
      <Footer />
    </div>
  )
}

export default Landing