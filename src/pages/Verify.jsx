import React from 'react'
import Card from '../component/card'
import Bg from '../component/Bg'
import { useNavigate } from 'react-router-dom'

const Verify = () => {
  const navigate = useNavigate()
  return (
    <div>
      <Bg/>
      <div className=" bg-black  h-lvh m-0 p-0 text-white flex justify-center items-center gap-0 flex-col">
        <Card />

<span className='border-lime-700 border-2 relative items-center w-14 h-14 bg-lime-700 top-0 rounded-full  flex justify-center'>✓</span>
<span className=' text-cyan-600 font-bold font-sans text-5xl top-1/3 flex justify-center m-0 p-0 absolute h-3'>Welcome to the app</span>
<span className='text-lime-700 text-xl relative'> Verified</span>
<button onClick={() => navigate('/App')} className='m-4 bg-green-600 relative text-xl w-36' >Next</button>
      </div>
    </div>
  )
}

export default Verify