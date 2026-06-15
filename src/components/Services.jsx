import React from 'react'
import icon1 from "../assets/icons/Icon Container (1).png"
import bob5 from "../assets/images/Button (5).png"
import icon2 from "../assets/icons/Icon Container (2).png"
import icon3 from "../assets/icons/Icon Container (3).png"
import icon4 from "../assets/icons/Icon Container (4).png"

export const Services = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-20'>
                <h1 className='bg-[#191919] text-4xl lg:text-5xl py-5 lg:py-9 px-7 rounded-2xl'>Our Services</h1>

                <div className='mt-10'>
                    <div className='flex lg:flex-row lg:gap-0 gap-5 flex-col justify-between'>
                        <div className='bg-[#191919] w-[95%] m-auto lg:w-170 p-10 rounded-2xl flex flex-col gap-7'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-4'>
                                    <img src={icon1} alt="" />
                                    <p className='text-3xl'>Web Design</p>
                                </div>
                                <div className='lg:flex hidden items-center gap-4'>
                                    <img src={bob5} alt="" />
                                    <p className='text-[#B3B3B2]'>Book A Call</p>
                                </div>
                            </div>

                            <p className='text-[#B3B3B2] mt-8'>Our Web Design service is all about creating visually stunning and user-friendly websites that leave a lasting.</p>

                            <h1 className='text-3xl text-end lg:block hidden'>Starts From $1,500</h1>

                            <button className='lg:hidden block bg-[#CE7D63] text-[black] rounded-2xl py-3'>Book A Call</button>
                        </div>

                        <div className='bg-[#191919] w-[95%] m-auto lg:w-173 p-10 rounded-2xl flex flex-col gap-7'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-4'>
                                    <img src={icon2} alt="" />
                                    <p className='text-3xl'>Mobile App Development</p>
                                </div>
                                <div className='lg:flex hidden items-center gap-4'>
                                    <img src={bob5} alt="" />
                                    <p className='text-[#B3B3B2]'>Book A Call</p>
                                </div>
                            </div>

                            <p className='text-[#B3B3B2] mt-8'>With our Mobile App Development service, we harness the power of mobile technology to create cutting-edge applications that engage your customers on-the-go.</p>

                            <h1 className='text-3xl text-end lg:block hidden'>Starts From $2,500</h1>

                            <button className='lg:hidden block bg-[#CE7D63] text-[black] rounded-2xl py-3'>Book A Call</button>
                        </div>
                    </div>
                </div>

                <div className='mt-5'>
                    <div className='flex lg:flex-row lg:gap-0 gap-5 flex-col justify-between'>
                        <div className='bg-[#191919] w-[95%] m-auto lg:w-170 p-10 rounded-2xl flex flex-col gap-7'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-4'>
                                    <img src={icon3} alt="" />
                                    <p className='text-3xl'>Web Development</p>
                                </div>
                                <div className='lg:flex hidden items-center gap-4'>
                                    <img src={bob5} alt="" />
                                    <p className='text-[#B3B3B2]'>Book A Call</p>
                                </div>
                            </div>

                            <p className='text-[#B3B3B2] mt-8'>Our Web Development service is focused on turning your website into a powerful digital asset. We utilize the latest technologies and industry best practices to build.</p>

                            <h1 className='text-3xl text-end lg:block hidden'>Starts From $1,800</h1>

                            <button className='lg:hidden block bg-[#CE7D63] text-[black] rounded-2xl py-3'>Book A Call</button>
                        </div>

                        <div className='bg-[#191919] w-[95%] m-auto lg:w-173 p-10 rounded-2xl flex flex-col gap-7'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-4'>
                                    <img src={icon4} alt="" />
                                    <p className='text-3xl'>Digital Marketing</p>
                                </div>
                                <div className='lg:flex hidden items-center gap-4'>
                                    <img src={bob5} alt="" />
                                    <p className='text-[#B3B3B2]'>Book A Call</p>
                                </div>
                            </div>

                            <p className='text-[#B3B3B2] mt-8'>In the digital age, marketing is a critical aspect of your business's success. Our Digital Marketing service employs data-driven strategies to enhance your brand's visibility</p>

                            <h1 className='text-3xl text-end lg:block hidden'>Starts From $1,200</h1>

                            <button className='lg:hidden block bg-[#CE7D63] text-[black] rounded-2xl py-3'>Book A Call</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
