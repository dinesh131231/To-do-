import React from 'react'
import Bg from '../component/Bg'
import { useNavigate } from 'react-router-dom'


const Register = () => {
  const navigate = useNavigate()
  return (
    <div className="bg-black h-screen relative overflow-hidden"> 
       <Bg/>
       
        <div className="relative z-10 h-screen flex items-center justify-center flex-col gap-4">
            <div className="w-56 h-96 border border-white/30 rounded-2xl text-white flex justify-center items-center bg-white/10 backdrop-blur-md shadow-2xl font-sans"> hi i am a divabout</div>
            <button onClick={() => navigate('/login')} className='bg-blue-500 px-6 py-3 rounded-lg font-semibold text-white hover:bg-blue-600 shadow-lg shadow-blue-500/50 hover:shadow-blue-500/80 transition-all'>Register</button> 
           
         </div>
         </div>
        
  )
}

export default Register