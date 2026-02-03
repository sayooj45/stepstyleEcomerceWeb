import React from 'react'
import masterCard from '../assets/images/products/masterCard.jpg'
import visaCard from '../assets/images/products/visaCard.jpg'
import paypalCard from '../assets/images/products/paypalCard.jpg'
const Footer = () => {
  return (
    <div className="bg-[rgb(var(--nav-Primary-bg))] w-full text-white">
        <div className=" mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className='border-b md:border-r border-white/10 p-4'>
                <h1 className='text-[32px] logo-font '>StepStyle</h1>
                <p className='p-4'><b>StepStyle</b> is your ultimate online destination for the latest trending footwear. 
                Shop from a wide range of stylish sneakers, athletic shoes, and more. Step up your style with <b>StepStyle.</b></p>
                <div className='flex gap-2'>
                    <i class="fa-brands fa-facebook-f p-3 bg-[rgb(var(--nav-Secondary-bg))] rounded-sm"></i>
                    <i class="fa-brands fa-twitter p-3 bg-[rgb(var(--nav-Secondary-bg))] rounded-sm" ></i>
                    <i class="fa-brands fa-instagram p-3 bg-[rgb(var(--nav-Secondary-bg))] rounded-sm"></i>
                    <i class="fa-brands fa-youtube p-3 bg-[rgb(var(--nav-Secondary-bg))] rounded-sm"></i>
                </div>
            </div>
            <div className='p-4 border-b md:border-r border-white/10'>
                <h1 className='text-[24px] font-bold text-[#0c91eb]'>News letter</h1>
                <p className='p-4'>Subscribe to our newsletter to receive the latest updates, exclusive offers, and new arrivals.</p>
                <div className="flex flex-col sm:flex-row gap-2 mt-3">
                    <input type="text" placeholder='Enter Your Email ' className='border p-2 bg-[#19285e] rounded-sm outline-none'  />
                    <button className='bg-[rgb(var(--color-primary))] p-2 font-semibold rounded-sm'>Subscribe</button>
                </div>
                <div className='mt-6'>
                    <h1  className="text-sm font-semibold text-gray-300">Accepted Payments</h1>
                    <div className=''> 
                        <ul className='flex items-center gap-4'>
                            <li><img src={visaCard} alt="visa" className='w-16 rounded-md'/></li>
                            <li><img src={masterCard} alt="master" className='w-16 rounded-md' /></li>
                            <li><img src={paypalCard} alt="paypal" className='w-16 rounded-md'/></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className="bg-[rgb(var(--nav-Secondary-bg))] py-12">
  <div className="container mx-auto px-6">

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

      {/* Shop */}
      <div>
        <h3 className="text-lg font-bold text-[#0c91eb] mb-4">Shop</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          {['Home', 'Shop', 'Categories', 'Cart'].map(item => (
            <li key={item} className="hover:text-white cursor-pointer transition">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Company */}
      <div>
        <h3 className="text-lg font-bold text-[#0c91eb] mb-4">Company</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          {['About Us', 'Careers', 'Blog'].map(item => (
            <li key={item} className="hover:text-white cursor-pointer transition">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Customer Service */}
      <div>
        <h3 className="text-lg font-bold text-[#0c91eb] mb-4">Customer Service</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          {['Contact Us', 'FAQs', 'Shipping & Return', 'Privacy Policy'].map(item => (
            <li key={item} className="hover:text-white cursor-pointer transition">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Newsletter */}
      <div>
        <h3 className="text-lg font-bold text-[#0c91eb] mb-4">Newsletter</h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          Subscribe to our newsletter for the latest updates and exclusive offers.
        </p>
      </div>

    </div>

    {/* Divider */}
    <div className="border-t border-white/10 mt-10 pt-6 text-center">
      <p className="text-sm text-gray-400">
        © {new Date().getFullYear()} <span className="font-medium text-white">StepStyle</span>. All rights reserved.
      </p>
    </div>

  </div>
</div>

    </div>
  )
}

export default Footer