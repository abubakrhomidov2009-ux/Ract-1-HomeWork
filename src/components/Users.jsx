import React, { useState } from 'react'
import img58 from "../assets/images/Image (58).png"
import img59 from "../assets/images/Image (59).png"
import img60 from "../assets/images/Image (60).png"
import MediaCard from './Cards'
import AddDialog from './Dialog'
import TextField from '@mui/material/TextField';

export const Users = () => {
    const [data, setData] = useState([
        { id: 1, ava: img58, name: "Sarah Thompson", work: "CEO of BlueBloom", info: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30%" },
        { id: 2, ava: img59, name: "Wade Warren", work: "Art Director", info: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30%" },
        { id: 3, ava: img60, name: "Lisa Williams", work: "CEO Of HealthTech", info: "Their web design team created a stunning website that perfectly captured our brand's essence" }
    ])

    const [search, setSearch] = useState("")

    const searchedUsers = data.filter((e) => 
        e.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <>
            <section className='max-w-350 m-auto mt-20 px-4'>
                <div className='flex gap-4 items-center mb-5'>
                    <AddDialog data={data} setData={setData} />
                    
                    <TextField 
                        placeholder='Search...' 
                        type="text" 
                        value={search} 
                        onChange={(e) => setSearch(e.target.value)} 
                        variant="outlined"
                        sx={{
                            '& .MuiInputBase-input': {
                                color: 'white',
                            },
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'rgba(255, 255, 255, 0.5)',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'white',
                            },
                            '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'white',
                            }
                        }}
                    />
                </div>
                
                <div className='flex flex-wrap gap-6 justify-start'>
                    {searchedUsers.length > 0 ? searchedUsers.map((el) => (
                        <MediaCard key={el.id} data={data} setData={setData} el={el} />
                    )) : (
                        <span className="text-white">NOT Found</span>
                    )}
                </div>
            </section>
        </>
    )
}