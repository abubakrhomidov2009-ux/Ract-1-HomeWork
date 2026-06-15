import React from 'react'
import logo from "./assets/images/Logo (16).png"
import MobileDrawer from './components/MobileDrawer'
import { MainBody } from './components/MainBody'

export const App = () => {
  return (
    <>
    <header className='max-w-350 m-auto py-5'>
      <nav className='bg-[#191919]  py-5 px-10 rounded-2xl flex items-center justify-between'>
        <img src={logo} alt="" />

        <div className='lg:flex hidden items-center gap-3'>
          <button className='text-[#E7BEB1] bg-[#0F0F0F] py-3 px-5 rounded-2xl'>Home</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl'>Services</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl'>Projects</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl'>About</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl'>Careers</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl'>Blogs</button>
          <button className='bg-[#CE7D63] text-[black] py-3 px-5 rounded-2xl'>Contact Us</button>
        </div>
        <MobileDrawer/>
      </nav>
    </header>

    <MainBody/>
    </>
  )
}
export default App