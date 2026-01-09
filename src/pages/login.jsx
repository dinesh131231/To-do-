import React from 'react'
import Card from '../component/card'
import Bg from '../component/Bg'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  return (
    <>
    <Bg/>
      <div className=" bg-black  h-lvh m-0 p-0 text-red-900 flex justify-center items-center flex-col">
        <Card />

        <div className=" bg-transparent font-bold text-red-800 w-56 h-56 flex justify-center items-center flex-col  gap-4 rounded-full z-10 absolute ">
          <h1>login</h1>
          <input type="text" placeholder='Enter Email' width={10} className='pl-3 py-2 w-48 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-white/40 transition-all' />
          <input type="password" placeholder='Enter password' width={10} className='pl-3 py-2 w-48 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-white/40 transition-all' />
          <button onClick={() => navigate('/Verify')} className='bg-red-500 w-36'>Enter</button>

        </div>

      </div>


    </>
  )
}

export default Login