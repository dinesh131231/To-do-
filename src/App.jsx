import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Navbar from './component/navbar'
import Bg from './component/Bg'
import Profile from './component/Profile'
import { useNavigate } from 'react-router-dom'

function App() {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [visibleItems, setVisibleItems] = useState(0)
  const [showProfile, setShowProfile] = useState(false)

  const handleClick = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      setVisibleItems(0)
      const items = ['de', 'e', 'c']
      items.forEach((item, index) => {
        setTimeout(() => {
          setVisibleItems(prev => prev + 1)
        }, index * 300)
      })
    } else {
      setVisibleItems(0)
    }
  }

  const handleProfileClick = () => {
    setShowProfile(!showProfile)
  }

  const listItems = ['de', 'e', 'c']
  
  return (
    <> 
    <div className="bg-black h-screen relative overflow-hidden">
      <Bg/>
   <button onClick={() => navigate('/Input')} className=' relative z-10 text-5xl top-8 left-6 w-6 flex items-center text-white'>+</button>
   <div className='flex flex-col justify-center items-center   text-white'>
    <span 
      onClick={handleClick}
      className='w-60 border-2 cursor-pointer hover:bg-white/20 transition-all bg-white/10 backdrop-blur-md shadow-2xl rounded-md border-white h-9 text-center flex items-center justify-center'
    >
      decession
    </span>
    {isOpen && (
      <ul className='w-96 flex flex-col text-center rounded-lg mt-2'>
        {listItems.map((item, index) => (
          <li 
            key={index}
            className={`  bg-white/10 backdrop-blur-md shadow-2xl mt-2 rounded-md py-2 transition-all duration-300 ${
              index < visibleItems ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    )}
   </div>
   <div 
     onClick={handleProfileClick}
     className="profile border-2 absolute z-10 right-4 top-8 border-white w-14 h-14 rounded-full text-white text-center flex items-center justify-center font-bold text-3xl cursor-pointer hover:bg-white/20 transition-all"
   >
     D
   </div>
   {showProfile && (
     <div className="fixed bottom-0 left-0 right-0 z-20 bg-transparent">
       <div className="flex justify-center p-4">
         <Profile/>
       </div>
     </div>
   )}
   </div>
    </>
  )
}

export default App
