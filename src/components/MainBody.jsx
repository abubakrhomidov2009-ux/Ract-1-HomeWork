import React from 'react'
import start from "../assets/images/Button (2).png"
import sub from "../assets/images/Sub Container.png"
import img55 from "../assets/images/Image (55).png"
import bob3 from "../assets/images/Button (3).png"
import { States } from './States'
import { Reasons } from './Reasons'
import { Services } from './Services'
import { Works } from './Works'
import { Testimonials } from './Testimonials'
import { Questions } from './Questions'
import { Users } from './Users'

export const MainBody = () => {
    return (
        <>
            <main>
                <section className='max-w-350 m-auto flex justify-between'>
                    <div className='bg-[#191919] w-220 py-8 lg:py-13 px-10 rounded-2xl flex flex-col gap-10 lg:gap-20'>
                        <div className='flex lg:flex-row flex-col lg:gap-0 gap-5 items-start'>
                            <h1 className='lg:text-6xl text-3xl font-bold lg:w-140'>Digital Solutions <span></span> That Drive Success</h1>
                            <img className='cursor-pointer' src={start} alt="" />
                        </div>
                        <p className='text-[#676665]'>At NexGen, we believe in the transformative power of digital solutions. Our team of experts is dedicated to helping businesses like yours thrive in the fast-paced digital landscape.</p>
                        <img src={sub} alt="" />
                    </div>

                    <div className='bg-[#191919] lg:block hidden rounded-2xl'>
                        <div className='relative'>
                            <img className='rounded-2xl' src={img55} alt="" />
                            <img className='absolute bottom-66 left-92 cursor-pointer' src={bob3} alt="" />
                        </div>

                        <div className='px-10 mt-7'>
                            <h1 className='text-2xl'>Estatein Real Estate</h1>
                            <p className='text-[#B3B3B2]'>Web Development. </p>
                        </div>
                    </div>
                </section>

                <States/>

                <Reasons/>

                <Services/>

                <Works/>

                <Testimonials/>

                <Questions/>

                <Users/>
            </main>
        </>
    )
}
