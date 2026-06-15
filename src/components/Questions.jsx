import React from 'react'
import bob5 from "../assets/images/Button (5).png"
import Accardion from './Accardion'


export const Questions = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-20'>
                <div className='bg-[#191919] py-5 lg:py-9 px-7 rounded-2xl flex justify-between items-center'>
                    <h1 className='text-4xl lg:text-5xl'>Frequently Asked Questions</h1>
                    <div className='lg:flex hidden items-center gap-4'>
                        <img src={bob5} alt="" />
                        <p>View All</p>
                    </div>
                </div>

                <div className='mt-10 flex lg:flex-row flex-col justify-between'>
                    <Accardion />

                    <div className='bg-[#191919] w-[95%] m-auto lg:w-140 h-150 p-10 rounded-2xl'>
                        <h1 className='text-3xl'>Ask your question</h1>

                        <div className='mt-10 flex flex-col gap-5'>
                            <div className='flex flex-col gap-3'>
                                <label htmlFor="">NAME</label>
                                <input className='text-[#676665] bg-[#0F0F0F] py-5 px-5 rounded-2xl' type="text" placeholder='Enter your name' />
                            </div>
                            <div className='flex flex-col gap-3'>
                                <label htmlFor="">EMAIL</label>
                                <input className='text-[#676665] bg-[#0F0F0F] py-5 px-5 rounded-2xl' type="text" placeholder='Enter your email' />
                            </div>
                            <div className='flex flex-col gap-3'>
                                <label htmlFor="">YOUR QUESTION</label>
                                <textarea className='text-[#676665] bg-[#0F0F0F] py-5 h-30 px-5 rounded-2xl' placeholder='Enter Your Question Here .....' name="" id=""></textarea>
                            </div>
                            <button className='bg-[#CE7D63] text-[black] rounded-2xl py-3'>Send Your Message</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
