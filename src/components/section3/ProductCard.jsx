import React from 'react'

const ProductCard = () => {
  return (
    <div className='w-full cursor-pointer'>
      
      <div className='w-full aspect-4/5 overflow-hidden'>
        <img 
          src="/images/p-1.png" 
          alt="product" 
          className='w-full h-full object-cover'
        />
      </div>

      <div className='my-4'>
        <h3 className='mb-2 text-[16px] leading-5 tracking-[-0.35px] font-black'>
          TrendWatch S1
        </h3>
        <p className='text-[12px] font-bold leading-4 tracking-[2.6px]'>
          $499.00
        </p>
      </div>

    </div>
  )
}

export default ProductCard