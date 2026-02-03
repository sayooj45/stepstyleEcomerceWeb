import React from 'react'
import shoeBanner from '../assets/images/shoeBanner.jpg'
import shoeBanner2 from '../assets/images/shoeBanner2.jpg'

import {Swiper,SwiperSlide} from 'swiper/react'
import {Autoplay,EffectFade} from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-fade'

  const slides = [
  {
    image: shoeBanner,
    title: 'Find Your Perfect',
    highlight: 'Footwear',
    offer: 'Up to 50% Off',
  },
  {
    image: shoeBanner2,
    title: 'Step Into',
    highlight: 'Comfort',
    offer: 'New Arrivals',
  },
]

const Banner = () => {

  return (

    <section className='relative  w-full h-[45vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] '>
      <Swiper
      modules={[Autoplay,EffectFade]}
      effect='fade'
      autoplay={{delay:5000,disableOnInteraction:false}}
      loop
      className='h-full'>
        {slides.map((slide,index)=>(
          <SwiperSlide key={index}>
            <div className='relative h-full w-full'>
              {/* Background image  */}
              <img
                src={slide.image}
                alt="banner"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* overlay  */}
              <div className="absolute inset-0 bg-black/50 md:bg-black/35"/>

              {/* Content  */}
              <div className='relative z-10 h-full flex items-center '>
                <div className='px-6 md:px-16 text-white animate-fadeInUp'>
                  
                  <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight tracking-tight animate-fadeInUp [animation-delay:0.1s]">
                    {slide.title}{' '}
                    <span className="text-orange-400">
                      {slide.highlight}
                    </span>
                  </h2>

                  <p className="mt-4 text-lg text-gray-200 animate-fadeInUp [animation-delay:0.25s]">
                    {slide.offer}
                  </p>

                  <button className="mt-6 px-6 py-3 bg-orange-500 hover:bg-orange-600 transition 
                  rounded-sm font-medium animate-fadeInUp [animation-delay:0.4s]
                  cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-400">
                    Shop Now
                  </button>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  )
}

export default Banner