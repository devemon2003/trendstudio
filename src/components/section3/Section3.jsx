import React, { useRef } from 'react'
import ProductCard from '../section3/ProductCard'
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Autoplay } from "swiper/modules"

const Section3 = ({ title, text }) => {
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  return (
    <div className='py-20 md:py-32 px-4 md:px-8 bg-[#F6F3F1] w-full'>

      <div className='flex flex-col md:flex-row items-start md:items-center justify-between max-w-7xl mx-auto mb-10 gap-6'>

        <h2 className='lg:text-[48px] md:text-[40px] text-[28px] font-black'>
          New Arrivals
        </h2>

        <div className='flex flex-col items-start md:items-end gap-3 w-full md:w-auto'>
          <h2 className='text-[13px] md:text-[15px] font-bold tracking-[3px]'>
            Drop 01/24
          </h2>

          <div className='hidden md:block'>
            <div className='flex items-center gap-2'>
              <button
                ref={prevRef}
                className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#222222] text-white 
              flex items-center justify-center text-lg md:text-xl 
              hover:bg-[#444444] transition"
              >
                ‹
              </button>

              <button
                ref={nextRef}
                className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#222222] text-white 
              flex items-center justify-center text-lg md:text-xl 
              hover:bg-[#444444] transition"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className='max-w-7xl mx-auto'>
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={10}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          grabCursor={true}

          onSwiper={(swiper) => {
            setTimeout(() => {
              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.navigation.nextEl = nextRef.current
              swiper.navigation.init()
              swiper.navigation.update()
            })
          }}

          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}


          slidesPerView={2}

          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
        >
          {[...Array(8)].map((_, i) => (
            <SwiperSlide key={i}>
              <ProductCard />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  )
}

export default Section3