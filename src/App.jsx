import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import HeroSection from './Components/HeroSection'
import Category from './Components/Category'
import TopSelling from './Components/TopSelling'
import BookATrip from './Components/BookATrip'
import Testimonials from './Components/Testimonials'
import Logo from './Components/Logo'
import Subscribe from './Components/Subscribe'
import Footer from './Components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
     <HeroSection/>
     <Category/>
     <TopSelling/>
     <BookATrip/> 
     <Testimonials/>
     <Logo/>
     <Subscribe/>
     <Footer/>
    </>
  )
}

export default App
