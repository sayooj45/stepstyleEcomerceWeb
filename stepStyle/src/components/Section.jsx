import React from 'react'
import sandels from '../assets/images/categories/sandels.png'
import heels from '../assets/images/categories/heels.png'
import boot from '../assets/images/categories/boot.png'
import sneaker from '../assets/images/categories/sneaker.png'
const Section = () => {
  const categories = [{
    title:"Sneakers",
    image:sneaker
  },
  {
    title:"Boots",
    image:boot
  },
  {
    title:"Heels",
    image:heels
  },
  {
    title:"Sandels",
    image:sandels
  },
]
  return (
    <div className='p-4 mx-auto'>
      <h3 className='font-bold p-5 text-[rgb(var(--Primary-Text))] text-lg'>Shop by Categories</h3>
      <div className='grid max-sm:grid-cols-1 max-md:grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 p-4 '>
      {categories.map((item,index)=>(
        <div key={index} className='bg-white flex flex-col items-center rounded-lg p-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group'>
            <img src={item.image} alt={item.title} className='w-40 h-40 object-cover transition-transform duration-300 group-hover:scale-105 '/>
          <h2 className=' font-semibold mt-3 text-base text-[rgb(var(--Primary-Text))]'>{item.title}</h2>
        </div>
      ))}
      </div>
    </div>
  )
}

export default Section