import React from 'react'
import bob5 from "../assets/images/Button (5).png"
import person1 from "../assets/images/Image (58).png"
import bob6 from "../assets/icons/Button (6).png"
import img59 from "../assets/images/Image (59).png"
import img60 from "../assets/images/Image (60).png"
import img61 from "../assets/images/Image (61).png"

export const Testimonials = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-20'>
                <div className='bg-[#191919] py-5 lg:py-9 px-7 rounded-2xl flex justify-between items-center'>
                    <h1 className='text-4xl lg:text-5xl'>Testimonials</h1>
                    <div className='lg:flex hidden items-center gap-4'>
                        <img src={bob5} alt="" />
                        <p>ALL Testimonials</p>
                    </div>
                </div>

                <div className='mt-10 flex lg:flex-row flex-col gap-5 lg:gap-0 justify-between'>
                    <div className='bg-[#191919] w-85 p-5 m-auto rounded-2xl flex flex-col gap-7'>
                        <h1 className='text-2xl'>NexGen turned our business around!</h1>
                        <p className='text-[#B3B3B2]'>Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!</p>

                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
                                <img src={person1} alt="" />
                                <div>
                                    <h1>Sarah Thompson</h1>
                                    <p className='text-[#81807E]'>CEO of BlueBloom</p>
                                </div>
                            </div>
                            <img src={bob6} alt="" />
                        </div>
                    </div>

                    <div className='bg-[#191919] w-85 p-5 m-auto rounded-2xl flex flex-col gap-7'>
                        <h1 className='text-2xl'>NexGen turned our business around!</h1>
                        <p className='text-[#B3B3B2]'>Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!</p>

                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
                                <img src={img59} alt="" />
                                <div>
                                    <h1>Wade Warren</h1>
                                    <p className='text-[#81807E]'>Art Director</p>
                                </div>
                            </div>
                            <img src={bob6} alt="" />
                        </div>
                    </div>

                    <div className='bg-[#191919] w-85 p-5 m-auto rounded-2xl flex flex-col gap-7'>
                        <h1 className='text-2xl'>Working with NexGen was a pleasure.</h1>
                        <p className='text-[#B3B3B2]'>Their web design team created a stunning website that perfectly captured our brand's essence. The feedback from our customers has been overwhelmingly.</p>

                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
                                <img src={img60} alt="" />
                                <div>
                                    <h1>Lisa Williams</h1>
                                    <p className='text-[#81807E]'>CEO Of HealthTech</p>
                                </div>
                            </div>
                            <img src={bob6} alt="" />
                        </div>
                    </div>

                    <div className='bg-[#191919] w-85 p-5 m-auto rounded-2xl flex flex-col gap-7'>
                        <h1 className='text-2xl'>NexGen's web design team brought our vision to life.</h1>
                        <p className='text-[#B3B3B2]'>Their responsive design ensures our website looks stunning on all devices, contributing to increased user engagement.</p>

                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
                                <img src={img61} alt="" />
                                <div>
                                    <h1>Jennifer Lee</h1>
                                    <p className='text-[#81807E]'>COO of Foodie Haven</p>
                                </div>
                            </div>
                            <img src={bob6} alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
