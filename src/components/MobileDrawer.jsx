import React, { useState } from 'react'
import { SwipeableDrawer } from '@mui/material'
import burgur from "../assets/icons/Button (1).png"

export const MobileDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = (openState) => (event) => {
    if (event && event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setIsOpen(openState);
  };

  return (
    <>
      {/* Burger Button - Only visible on mobile/tablet screens */}
      <div className='lg:hidden block'>
        <button onClick={toggleDrawer(true)} className="flex items-center justify-center">
          <img src={burgur} alt="Open Menu" />
        </button>
      </div>

      {/* Slide-out Drawer */}
      <SwipeableDrawer
        anchor="right"
        open={isOpen}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
      >
        {/* Drawer Menu Items */}
        <div className='bg-[#191919] h-full w-62 p-5 flex flex-col gap-4'>
          <button className='text-[#E7BEB1] bg-[#0F0F0F] py-3 px-5 rounded-2xl text-left'>Home</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl text-left'>Services</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl text-left'>Projects</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl text-left'>About</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl text-left'>Careers</button>
          <button className='bg-[#0F0F0F] text-[#81807E] py-3 px-5 rounded-2xl text-left'>Blogs</button>
          <button className='bg-[#CE7D63] text-[black] py-3 px-5 rounded-2xl text-left'>Contact Us</button>
        </div>
      </SwipeableDrawer>
    </>
  )
}

export default MobileDrawer