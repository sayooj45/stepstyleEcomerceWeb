import React, { useEffect, useState } from 'react'
import {Link, NavLink} from 'react-router-dom'
import { useLocation } from 'react-router-dom' 

const Navbar = () => {

  const [menuOpen,setMenuOpen] = useState(false)
   const [catOpen, setCatOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(null)

  const location = useLocation()


useEffect(() => {
  setMenuOpen(false)
}, [location.pathname])

  return (

 <nav className="bg-[rgb(var(--navbg))] text-white items-center  mx-auto px-4 flex items-center justify-between">
  <div>
    <h1 className='text-[32px] logo-font p-4'>StepStyle</h1>
  </div>
  <div className='hidden lg:flex '>
    <ul className='flex '>
      <li>
        <NavLink to='/' className={({isActive})=>
        `relative inline-block px-5 font-medium ${isActive? 'text-[#0c91eb]':'text-white'}
             after:content-['']
             after:block
             after:absolute after:left-0 after:-bottom-1
             after:h-[2px] after:w-0
             after:bg-[rgb(var(--White-Text))]
             after:transition-all after:duration-300
             ${isActive ? 'after:w-full' :'after:w-0 hover:after:w-full'}`}>Home</NavLink>
      </li>
      <li>
        <NavLink to='/shop' className={({isActive})=>
        `relative inline-block px-5 font-medium ${isActive? 'text-[#0c91eb]':'text-white'}
             after:content-['']
             after:block
             after:absolute after:left-0 after:-bottom-1
             after:h-[2px] after:w-0
             after:bg-[rgb(var(--White-Text))]
             after:transition-all after:duration-300
             ${isActive ? 'after:w-full' :'after:w-0 hover:after:w-full'}`}>Shop</NavLink>
      </li>
      <li className="relative group/categories">
        <Link className='px-5 font-medium cursor-pointer'>Categories 
        <i className="fa-solid fa-angle-down ml-2 transition-transform duration-300 group-hover/categories:rotate-180"></i></Link>
        {/* dropdown  */}

        <ul className='absolute left-0 top-full mt-1 pointer-events-auto whitespace-nowrap hover:delay-100
        min-w-[180px]
        bg-white text-[rgb(var(--Primary-Text))]
        rounded-sm shadow-lg
        opacity-0 invisible
        translate-y-2
        transition-all duration-200 ease-out
        z-50
        group-hover/categories:opacity-100
        group-hover/categories:visible
        group-hover/categories:translate-y-0'>
          <li className="relative group/men border-b border-gray-100">
      <Link to="" className="flex justify-between items-center px-5 py-3 hover:bg-gray-100">
        Men
        <i className="fa-solid fa-angle-right text-sm  transition-all duration-300 ease-out group-hover/men:rotate-90"></i>
      </Link>
      {/*men dropdown  */}
      <ul className='absolute left-full top-0 ml-1 z-50 pointer-events-auto whitespace-nowrap hover:delay-100
          min-w-[180px]
          bg-white rounded-sm shadow-lg
          opacity-0 invisible translate-x-2
          transition-all duration-200 ease-out
          group-hover/men:opacity-100
          group-hover/men:visible
          group-hover/men:translate-x-0'
      >
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Casual</Link>
        </li>
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Formal</Link>
        </li>
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Sports</Link>
        </li>
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Sandals</Link>
        </li>
      </ul>
    </li>
    <li className="border-b border-gray-100 relative group/women">
      <Link to="" className="flex justify-between items-center px-5 py-3 hover:bg-gray-100">
        Women
      <i className="fa-solid fa-angle-right text-sm  transition-all duration-300 ease-out group-hover/women:rotate-90"></i>
      </Link>
      {/*women dropdown  */}
      <ul className='absolute left-full top-0 ml-1 pointer-events-auto whitespace-nowrap hover:delay-100
          min-w-[180px]
          bg-white rounded-sm shadow-lg
          opacity-0 invisible translate-x-2
          transition-all duration-200 ease-out
          group-hover/women:opacity-100
          group-hover/women:visible
          group-hover/women:translate-x-0'
      >
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Heels</Link>
        </li>
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Flats</Link>
        </li>
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Sneakers</Link>
        </li>
      </ul>
    </li>
    <li className='border-b border-gray-100 relative group/kids'>
      <Link to="" className="flex justify-between items-center px-5 py-3 hover:bg-gray-100">
        Kids
        <i className="fa-solid fa-angle-right text-sm  transition-all duration-300 ease-out group-hover/kids:rotate-90"></i>
      </Link>
        {/* kids dropdown  */}
        <ul className='absolute left-full top-0 ml-1 pointer-events-auto whitespace-nowrap hover:delay-100
          min-w-[180px]
          bg-white rounded-sm shadow-lg
          opacity-0 invisible translate-x-2
          transition-all duration-200 ease-out
          group-hover/kids:opacity-100
          group-hover/kids:visible
          group-hover/kids:translate-x-0'>

        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>School</Link>
        </li>
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Sports</Link>
        </li>
        <li className='border-b border-gray-100'>
          <Link className='block px-5 py-3 hover:bg-gray-100'>Sandals</Link>
        </li>
          </ul>
    </li>
        </ul>
      </li>
      <li>
        <NavLink to='/wishlist' className={({isActive})=>
        `relative inline-block px-5 font-medium ${isActive? 'text-[#0c91eb]':'text-white'}
             after:content-['']
             after:block
             after:absolute after:left-0 after:-bottom-1
             after:h-[2px] after:w-0
             after:bg-[rgb(var(--White-Text))]
             after:transition-all after:duration-300
             ${isActive ? 'after:w-full' :'after:w-0 hover:after:w-full'}`}>Wishlist</NavLink>
      </li>
      <li>
        <NavLink to='/cart' className={({isActive})=>
        `relative inline-block px-5 font-medium ${isActive? 'text-[#0c91eb]':'text-white'}
             after:content-['']
             after:block
             after:absolute after:left-0 after:-bottom-1
             after:h-[2px] after:w-0
             after:bg-[rgb(var(--White-Text))]
             after:transition-all after:duration-300
             ${isActive ? 'after:w-full' :'after:w-0 hover:after:w-full'}`} >Cart</NavLink>
      </li>
    </ul>
  </div>
  <div className='bg-[rgb(var(--Main-Background))] py-3 flex items-center px-5 rounded-sm  hidden lg:flex'>
    <button className="
    px-5 py-2 mr-5 rounded-sm font-medium
    bg-[rgb(var(--navbg))]
    text-white
    border border-transparent

    transition-all duration-300 ease-out
    hover:border-white
    hover:shadow-[0_0_0_3px_rgba(255,255,255,0.25)]
    active:scale-[0.97]
  
  "><span className="relative z-10">Login</span></button>
    <button className='   
    px-5 py-2 mr-5 rounded-sm font-medium
    bg-white
    text-[rgb(var(--Primary-Text))]
    border border-transparent

    transition-all duration-300 ease-out
    hover:border-[rgb(var(--Main-Background))]
    hover:shadow-[0_0_0_3px_rgba(255,255,255,0.25)]
    active:scale-[0.97]'><span className="relative z-10">Sign Up</span></button>
  </div>

  <div
  className="lg:hidden border px-4 py-2 rounded-sm cursor-pointer z-50"
  onClick={() => setMenuOpen(true)}
>
  <i className="fa-solid fa-bars text-2xl"></i>
</div>

{menuOpen && (
  <div
    onClick={() => setMenuOpen(false)}
    className="fixed inset-0 backdrop-blur-md bg-opacity-95 z-40 lg:hidden"
  />
)}

<div
  className={`
    fixed top-0 left-0 h-full w-[280px]
    bg-[rgb(var(--navbg))]
    text-white
    z-50
    transform transition-transform duration-300 ease-in-out
    ${menuOpen ? 'translate-x-0' : '-translate-x-full'}
    lg:hidden
  `}
>
  {/* mobile view  */}
<div className="flex flex-col h-full">

  {/* Header */}
  <div className="flex items-center justify-between px-5 py-4 border-b border-white/20">
    <h2 className="text-xl font-semibold">StepStyle</h2>
    <button onClick={() => setMenuOpen(false)}>
      <i className="fa-solid fa-xmark text-xl"></i>
    </button>
  </div>

  {/* Menu */}
  <ul className="flex-1 overflow-y-auto px-5 py-4 space-y-3">

    <NavLink to="/" onClick={() => setMenuOpen(false)} className="block">
      Home
    </NavLink>

    <NavLink to="/shop" onClick={() => setMenuOpen(false)} className="block">
      Shop
    </NavLink>

    {/* Categories */}
    <li>
      <button
        onClick={() => setCatOpen(!catOpen)}
        className="w-full flex justify-between items-center"
      >
        Categories
        <i className={`fa-solid fa-angle-down transition-transform ${catOpen ? 'rotate-180' : ''}`}></i>
      </button>

      {catOpen && (
        <ul className="pl-4 mt-2 text-sm text-gray-200 space-y-2">

          {/* Men */}
          <li>
            <button
              onClick={() => setSubOpen(subOpen === 'men' ? null : 'men')}
              className="w-full flex justify-between"
            >
              Men
              <i className={`fa-solid fa-angle-down transition-transform ${subOpen === 'men'? 'rotate-180' :'' }`}></i>
            </button>

            {subOpen === 'men' && (
              <ul className="pl-4 mt-1 space-y-1">
                <li>Casual</li>
                <li>Formal</li>
                <li>Sports</li>
              </ul>
            )}
          </li>

          {/* Women */}
          <li>
            <button
              onClick={() => setSubOpen(subOpen === 'women' ? null : 'women')}
              className="w-full flex justify-between"
            >
              Women
              <i className={`fa-solid fa-angle-down transition-transform ${subOpen === 'women'? 'rotate-180' :'' }`}></i>
            </button>

            {subOpen === 'women' && (
              <ul className="pl-4 mt-1 space-y-1">
                <li>Heels</li>
                <li>Flats</li>
                <li>Sneakers</li>
              </ul>
            )}
          </li>

          {/* Kids */}
          <li>
            <button
              onClick={() => setSubOpen(subOpen === 'kids' ? null : 'kids')}
              className="w-full flex justify-between"
            >
              Kids
              <i className={`fa-solid fa-angle-down transition-transform ${subOpen === 'kids'? 'rotate-180' :'' }`}></i>
            </button>

            {subOpen === 'kids' && (
              <ul className="pl-4 mt-1 space-y-1">
                <li>Schools</li>
                <li>Sports</li>
                <li>Sandals</li>
              </ul>
            )}
          </li>

        </ul>
      )}
    </li>

    <NavLink to="/wishlist" onClick={() => setMenuOpen(false)}>
      Wishlist
    </NavLink>

    <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
      Cart
    </NavLink>
  </ul>

  {/* Footer buttons */}
  <div className="px-5 py-4 border-t border-white/20 flex gap-3">
    <button className="flex-1 border rounded-sm py-2">Login</button>
    <button className="flex-1 bg-white text-black rounded-sm py-2">
      Sign Up
    </button>
  </div>

</div>

</div>


  </nav>



  )
}

export default Navbar