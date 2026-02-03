import React, { useState } from 'react'
import kidsSAndles from '../assets/images/products/kidsSandles.jpg'
import kidsShoe from '../assets/images/products/kidsShoe.jpg'
import loafer from '../assets/images/products/loafer.jpg'
import menBoots from '../assets/images/products/menBoots.jpg'
import runningShoe from '../assets/images/products/runningShoe.jpg'
import womenSandles from '../assets/images/products/womenSandles.jpg'
import womenSneaker from '../assets/images/products/womenSneaker.jpg'
const Products = () => {
  const [liked,setLiked] = useState([])

  const toggleLike = (index) => {
    setLiked((prev)=>
    prev.includes(index)
    ? prev.filter((i)=> i !== index):
    [...prev,index])
  }

   const products = [{
    brand:"Nike",
    title:'Running Sneakers For Men',
    rating:4,
    prize:1500,
    offerPrize:750,
    offer:"50%",
    size:"6,7,8,9,10",
    image:runningShoe,
    numbers:10
   },
  {
    brand:"Adidas",
    title:'Men Round Toe Slip On Formal Loafers',
    rating:4,
    prize:1500,
    offerPrize:750,
    offer:"50%",
    size:"6,7,8,9,10",
    image:loafer,
    numbers:2
   },
  {
    brand:"Nike",
    title:'Kids Velcro Sports Sandals',
    rating:4,
    prize:1500,
    offerPrize:750,
    offer:"50%",
    size:"2,3,4",
    image:kidsSAndles,
    numbers:10
   },
  {
    brand:"Nike",
    title:'Women PU Comfort Sandals',
    rating:4,
    prize:1500,
    offerPrize:750,
    offer:"50%",
    size:"6,7,8,9,10",
    image:womenSandles,
    numbers:30
   },
  {
    brand:"Nike",
    title:'Men Mid-Top Chelsea Boots',
    rating:3,
    prize:1500,
    offerPrize:750,
    offer:"50%",
    size:"6,7,8,9,10",
    image:menBoots,
    numbers:10
   },
   {
    brand:"Nike",
    title:'Women Colourblocked Round Toe Sneakers',
    rating:5,
    prize:1500,
    offerPrize:750,
    offer:"50%",
    size:"6,7,8,9,10",
    image:womenSneaker,
    numbers:5
   },
   {
    brand:"Nike",
    title:'Boys Colourblocked Sneakers',
    rating:2,
    prize:1500,
    offerPrize:750,
    offer:"50%",
    size:"2,3,4",
    image:kidsShoe,
    numbers:10
   },
  ]
  return (
    <section className="p-4">

  <h2 className="font-bold py-5 text-[rgb(var(--Primary-Text))] text-lg">
    Popular Products
  </h2>

  <div className="grid
    grid-cols-1
    sm:grid-cols-2
    md:grid-cols-4
    lg:grid-cols-5
    gap-6 p-4
  ">
    {products.map((item, index) => (
      <div
        key={index}
        className="
          bg-white rounded-md overflow-hidden shadow-md w-full
          cursor-pointer transition-all duration-300
          hover:-translate-y-1 hover:shadow-lg
        "
      >
        <div className="relative">
          <img
            src={item.image}
            className="w-full h-56 object-cover"
            alt={item.title}
          />

          {/* Like Icon */}
          <span
            onClick={(e) => {
              e.stopPropagation()
              toggleLike(index)
            }}
            className="absolute top-3 right-3 cursor-pointer"
          >
            <i
              className={`fa-solid fa-heart text-2xl transition-all duration-300
              ${liked.includes(index)
                ? 'text-red-500 scale-110'
                : 'text-gray-300'}`}
            />
          </span>

          {/* Badge */}
          <span
            className={`absolute top-3 left-3 text-xs px-2 py-1 rounded
            ${
              item.numbers >= 10
                ? 'bg-green-200 text-green-700'
                : 'bg-red-100 text-red-600'
            }`}
          >
            {item.numbers >= 10 ? 'Hot Deal' : 'Only few left'}
          </span>
        </div>

        <div className="p-4">
          <h1 className="font-semibold text-sm text-[rgb(var(--Secondary-Text))]">
            {item.brand}
          </h1>

          <h2 className="text-sm mt-1">{item.title}</h2>

          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold">₹{item.offerPrize}</span>
            <span className="line-through text-sm text-[rgb(var(--Muted-Text))]">
              ₹{item.prize}
            </span>
            <span className="text-sm font-bold text-green-600">
              {item.offer} off
            </span>
          </div>

          <div className="flex mt-2 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <i
                key={i}
                className={`fa-solid fa-star ${
                  i >= item.rating && 'opacity-30'
                }`}
              />
            ))}
          </div>

          <p className="mt-2 text-sm">
            <span className="text-[rgb(var(--Muted-Text))] font-semibold">
              Size:
            </span>{' '}
            {item.size}
          </p>
        </div>
      </div>
    ))}
  </div>

</section>

  )
}

export default Products