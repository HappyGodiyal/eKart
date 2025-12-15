import React from "react"
import { Button } from "./components/ui/button"
import { createBrowserRouter } from "react-router-dom"
import Navbar from "./components/Navbar"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import Home from "./pages/Home"
import { RouterProvider } from "react-router"
import Verify from "./pages/Verify"
import VerifyEmail from "./pages/VerifyEmail"
import Footer from "./components/Footer"
import Profile from "./pages/Profile"
import Products from "./pages/Products"
import Cart from "./pages/Cart"

function App() {

  const router = createBrowserRouter(
    [
      {
        path: '/',
        element: <><Navbar /><Home /><Footer /></>
      },
      {
        path: '/login',
        element: <><Login /></>
      },
      {
        path: '/signup',
        element: <><SignUp /></>
      },
      {
        path: '/verify',
        element: <><Verify /></>
      },
      {
        path: '/verify/:token',
        element: <><VerifyEmail /></>
      },
      {
        path: '/profile/:id',
        element: <><Navbar /><Profile /></>
      },
      {
        path: '/products',
        element: <><Navbar /><Products /></>
      },
      {
        path: '/cart',
        element: <><Navbar /><Cart /></>
      },
    ]
  )
  return (
    <>
      {/* <h1 className="text-red-700">Hello Happy Godiyal</h1> will come on every page */}
      <RouterProvider router={router} />
    </>
  )
}

export default App
