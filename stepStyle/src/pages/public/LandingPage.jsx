import React from 'react'
import Navbar from '../../components/Navbar'
import Banner from '../../components/Banner'
import Section from '../../components/Section'
import Products from '../../components/Products'
import NewArrivals from '../../components/NewArrivals'
import Footer from '../../components/Footer'

function LandingPage() {
  return (
    <div className='bg-[rgb(var(--Main-Background))]'>
    <Navbar/>
    <Banner/>
    <Section/>
    <Products/>
    <NewArrivals/>
    <Footer/>
    </div>
  )
}

export default LandingPage