import React from 'react'
import Header from './components/header/Header.jsx'
import Hero from './components/section1/Hero.jsx'
import Section2 from './components/section2/Section2.jsx'
import Section3 from './components/section3/Section3.jsx'
import Section4 from './components/section4/Section4.jsx'
import Section5 from './components/section5/Section5.jsx'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Section2/>
      <Section3/>
      <Section4 title={'Best Selling'} text={'Hall of Fame'}/>
      <Section5/>
      <Section4 title={'Archive Sale'} text={'Final Reductions'}/>
    </div>
  )
}

export default App

