import React from 'react'

const Hero = () => {
  return (
    <div className="relative bg-[url('/images/herobannar.jpg')]  h-screen bg-cover bg-no-repeat">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-6 md:gap-16 font-black">
        <h1 className='text-white font-Epilogue text-[40px]  md:text-[80px]  lg:text-[100px]  xl:text-[128px] md:leading-30 md:tracking-[-6.4px]'>PRECISION AUDIO.</h1>
        <h3 className='text-white font-inter md:text-[30px] text-[15px] md:leading-8 tracking-[0.6px] font-bold'>Experience the pinnacle of sound engineering.</h3>
        <button className='bg-white md:py-5 md:px-12 cursor-pointer py-2.5 px-6 md:text-black font-inter font-bold text-[14px] md:leading-5 md:tracking-[4.2px] transition-all duration-300 hover:bg-black hover:text-white'>Explore Collection</button>
      </div>
    </div>
  )
}

export default Hero