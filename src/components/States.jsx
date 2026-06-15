import React from 'react'
import icon from "../assets/icons/Icon Container.png"

export const States = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-10 flex flex-wrap lg:gap-0 gap-4 items-center justify-between'>
                <div className='bg-[#191919] py-5 px-15 lg:px-8 lg:w-fit text-center rounded-2xl'>
                    <p className='text-[#B3B3B2]'>Clients</p>
                    <h1 className='text-[#DA9E8B] text-3xl lg:text-6xl'>200+</h1>
                </div>
                <div className='bg-[#191919] py-5 px-12 lg:px-8 lg:w-fit text-center rounded-2xl'>
                    <p className='text-[#B3B3B2]'>PROJECTS</p>
                    <h1 className='text-[#DA9E8B] text-3xl lg:text-6xl'>280+</h1>
                </div>
                <div className='bg-[#191919] py-5 px-8 lg:px-8 w-fit text-center rounded-2xl'>
                    <p className='text-[#B3B3B2]'>HAPPY CLIENTS</p>
                    <h1 className='text-[#DA9E8B] text-3xl lg:text-6xl'>100%</h1>
                </div>
                <div className='bg-[#191919] py-5 px-11 lg:px-8 w-fit text-center rounded-2xl'>
                    <p className='text-[#B3B3B2]'>FOLLOWER</p>
                    <h1 className='text-[#DA9E8B] text-3xl lg:text-6xl'>420k</h1>
                </div>
                <div className='bg-[#191919] py-5 px-30 lg:px-8 w-fit text-center rounded-2xl'>
                    <p className='text-[#B3B3B2]'>Years Of Experience</p>
                    <h1 className='text-[#DA9E8B] text-3xl lg:text-6xl'>10+</h1>
                </div>
                <div className='bg-[#191919] py-5 lg:py-7 px-23 lg:px-8 w-fit text-center rounded-2xl flex items-center gap-4 cursor-pointer'>
                    <img src={icon} alt="" />
                    <h1 className='text-[#DA9E8B] text-2xl'>Know More</h1>
                </div>
                
            </section>
        </>
    )
}
