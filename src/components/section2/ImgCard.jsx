import React from 'react'

const ImgCard = ({image,text}) => {
  return (
    <div className='relative w-96 h-128'>
      
      <img 
        src={image} 
        alt="" 
        className='absolute inset-0 w-full h-full object-cover'
      />

      <div className='absolute inset-0 bg-black/40'></div>

      <div className='absolute bottom-7 left-7 text-white z-10'>
        <h3 className='text-[36px] font-black leading-10 mb-3'>{text}</h3>
        <button className='text-[16px] font-bold leading-4 tracking-[3.6px]'>Shop Now</button>
      </div>

    </div>
  )
}

export default ImgCard