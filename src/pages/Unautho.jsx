import React from 'react'
import Card from '../component/card'
import Bg from '../component/Bg'
import { useNavigate } from 'react-router-dom'

const Unautho = () => {
    const navigate = useNavigate()
    return (
        <div>
            <div className=" bg-black  h-lvh m-0 p-0 text-white flex justify-center items-center gap-0 flex-col">
            <Bg/>
                <Card />

                <span className=' relative items-center w-14 h-14 bg-red-700 top-0 rounded-full  flex justify-center'>✕</span>
                <span className=' text-amber-300 font-bold font-sans text-5xl top-1/3 flex justify-center m-0 p-0 absolute h-3'>User not found</span>
                <button onClick={() => navigate('/Login')} className='bg-red-600 rounded-xl w-20 m-2 relative p-2'>Back</button>
            </div>
        </div>
    )
}

export default Unautho