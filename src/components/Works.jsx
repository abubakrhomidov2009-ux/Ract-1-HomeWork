import React from 'react'
import icon5 from "../assets/icons/Icon Container (5).png"
import bob5 from "../assets/images/Button (5).png"
import dot from "../assets/images/Shape.png"
import img56 from "../assets/images/Image (56).png"
import members from "../assets/images/Images Container.png"
import icon6 from "../assets/icons/Icon Container (6).png"
import img57 from "../assets/images/Image (57).png"

export const Works = () => {
    return (
        <>
            <section className='max-w-350 m-auto mt-20'>
                <h1 className='bg-[#191919] text-4xl lg:text-5xl py-5 lg:py-9 px-7 rounded-2xl'>Our Works</h1>

                <div className='mt-10 flex flex-col gap-5'>
                    <div className='flex lg:flex-row flex-col-reverse gap-3'>
                        <div className='bg-[#191919] lg:w-130 p-7 rounded-2xl flex flex-col gap-10 lg:gap-15'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-2'>
                                    <img src={icon5} alt="" />
                                    <p className='text-2xl'>Zenith Fitness App</p>
                                </div>
                                <div className='lg:flex hidden items-center gap-3'>
                                    <img src={bob5} alt="" />
                                    <p className='text-[#B3B3B2]'>Details</p>
                                </div>
                            </div>

                            <div>
                                <div className='bg-[#1F1F1F] flex items-center gap-2 w-fit p-2 px-4 rounded-2xl mt-3'>
                                    <p className='text-[#B3B3B2]'>Category</p>
                                    <img src={dot} alt="" />
                                    <p>Mobile App Development</p>
                                </div>
                                <div className='bg-[#1F1F1F] flex items-center gap-2 w-fit p-2 px-4 rounded-2xl mt-3'>
                                    <p className='text-[#B3B3B2]'>Time Taken</p>
                                    <img src={dot} alt="" />
                                    <p>6 months</p>
                                </div>
                            </div>

                            <p className='text-[#B3B3B2]'>An all-in-one health and wellness app that offers personalized fitness plans, nutrition guidance, and virtual workout classes.</p>

                            <div className='flex lg:hidden items-center gap-3'>
                                    <img src={bob5} alt="" />
                                    <p className='text-[#B3B3B2]'>Details</p>
                                </div>
                        </div>

                        <img className='lg:w-[35%]' src={img56} alt="" />

                        
                        <div className="bg-[#191919] p-7 rounded-2xl hidden lg:flex flex-col justify-between  border border-zinc-800/40">
                            <div>
                                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                                    Technologies Used
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">React Native</span>
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">Firebase</span>
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">Redux</span>
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">REST API</span>
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">MongoDB</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-zinc-800/80 pt-4 mt-4">
                                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                    Team Members
                                </h3>
                                <div className="">
                                    <img src={members} alt="" />
                                </div>
                            </div>

                            <button className="w-full bg-[#cd846a] hover:bg-[#bd745b] text-[#191919] font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition duration-200 mt-5">
                                Book a Call
                            </button>
                        </div>
                    </div>

                    <div className='flex lg:flex-row flex-col-reverse gap-3'>
                        <div className='bg-[#191919] lg:w-130 p-7 rounded-2xl flex flex-col gap-10 lg:gap-15'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-2'>
                                    <img src={icon6} alt="" />
                                    <p className='text-2xl'>A-Aura Ecommerce</p>
                                </div>
                                <div className='lg:flex hidden items-center gap-3'>
                                    <img src={bob5} alt="" />
                                    <p className='text-[#B3B3B2]'>Details</p>
                                </div>
                            </div>

                            <div>
                                <div className='bg-[#1F1F1F] flex items-center gap-2 w-fit p-2 px-4 rounded-2xl mt-3'>
                                    <p className='text-[#B3B3B2]'>Category</p>
                                    <img src={dot} alt="" />
                                    <p>Web Design & Development</p>
                                </div>
                                <div className='bg-[#1F1F1F] flex items-center gap-2 w-fit p-2 px-4 rounded-2xl mt-3'>
                                    <p className='text-[#B3B3B2]'>Time Taken</p>
                                    <img src={dot} alt="" />
                                    <p>3 months</p>
                                </div>
                            </div>

                            <p className='text-[#B3B3B2]'>A complete overhaul of a corporate website to enhance its brand identity and user experience.</p>

                            <div className='flex lg:hidden items-center gap-3'>
                                    <img src={bob5} alt="" />
                                    <p className='text-[#B3B3B2]'>Details</p>
                                </div>
                        </div>

                        <img className='lg:w-[35%]' src={img57} alt="" />

                        
                        <div className="bg-[#191919] p-7 rounded-2xl hidden lg:flex flex-col justify-between  border border-zinc-800/40">
                            <div>
                                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                                    Technologies Used
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">WordPress</span>
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">PHP</span>
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">HTML5</span>
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">CSS3</span>
                                    <span className="bg-[#1F1F1F] text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full border border-zinc-700/30">JavaScript</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-zinc-800/80 pt-4 mt-4">
                                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                    Team Members
                                </h3>
                                <div className="">
                                    <img src={members} alt="" />
                                </div>
                            </div>

                            <button className="w-full bg-[#cd846a] hover:bg-[#bd745b] text-[#191919] font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition duration-200 mt-5">
                                Book a Call
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
