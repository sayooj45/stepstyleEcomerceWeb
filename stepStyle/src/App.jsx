
import './App.css'
import Cart from './pages/customers/Cart'
import Shop from './pages/customers/Shop'
import Wishlist from './pages/customers/Wishlist'
import LandingPage from './pages/public/LandingPage'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
function App() {
  const router = createBrowserRouter([
    {
      path:'/',
      element:<LandingPage to='/home' replace/>
    },
    {
      path:'/shop',
      element:<Shop/>
    },
    {
      path:'/wishlist',
      element:<Wishlist/>
    },
    {
      path:'/cart',
      element:<Cart/>
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
