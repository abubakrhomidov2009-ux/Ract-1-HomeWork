import React from 'react'
import icon from "../assets/icons/Icon Container.png"

export const Reasons = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-25'>
                <h1 className='bg-[#191919] text-4xl lg:text-5xl py-5 lg:py-9 px-7 rounded-2xl'>Reasons to Choose NexGen for Your Digital Journey</h1>

                <div className='mt-10 flex lg:flex-row flex-col m-auto justify-between lg:gap-0 gap-5'>
                    <div className='bg-[#191919] w-[95%] m-auto lg:w-85 py-5 px-5 rounded-2xl flex flex-col gap-5'>
                        <h1 className='text-3xl'>Expertise in Cutting-Edge Technologies</h1>
                        <p className='text-[#B3B3B2]'>NexGen ensures your projects are powered by state-of-the-art technologies, guaranteeing innovation and future-proof solutions.</p>

                        <div className='flex items-center gap-5'>
                            <img className='cursor-pointer' src={icon} alt="" />
                            <p className='text-2xl text-[#B3B3B2]'>Learn More</p>
                        </div>
                    </div>

                    <div className='bg-[#191919] w-[95%] m-auto lg:w-85 py-5 px-5 rounded-2xl flex flex-col gap-5'>
                        <h1 className='text-3xl'>Proven Track Record of Success</h1>
                        <p className='text-[#B3B3B2]'>NexGen demonstrates a consistent ability to meet and exceed client expectations, providing reliable and effective web solutions tailored to diverse needs.</p>

                        <div className='flex items-center gap-5'>
                            <img className='cursor-pointer' src={icon} alt="" />
                            <p className='text-2xl text-[#B3B3B2]'>Learn More</p>
                        </div>
                    </div>

                    <div className='bg-[#191919] w-[95%] m-auto lg:w-85 py-5 px-5 rounded-2xl flex flex-col gap-5'>
                        <h1 className='text-3xl'>Client-Centric Approach</h1>
                        <p className='text-[#B3B3B2]'>At NexGen, we prioritize understanding our clients' unique requirements, fostering transparent communication throughout the development process.</p>

                        <div className='flex items-center gap-5'>
                            <img className='cursor-pointer' src={icon} alt="" />
                            <p className='text-2xl text-[#B3B3B2]'>Learn More</p>
                        </div>
                    </div>

                    <div className='bg-[#191919] w-[95%] m-auto lg:w-85 py-5 px-5 rounded-2xl flex flex-col gap-5'>
                        <h1 className='text-3xl'>Dedicated Team of Professionals</h1>
                        <p className='text-[#B3B3B2]'>Our professionals bring a wealth of expertise to the table, ensuring the delivery of top-notch, scalable, and secure web solutions for your business.</p>

                        <div className='cursor-pointer' className='flex items-center gap-5'>
                            <img src={icon} alt="" />
                            <p className='text-2xl text-[#B3B3B2]'>Learn More</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
