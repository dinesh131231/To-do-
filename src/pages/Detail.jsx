import React from 'react'
import Bg from '../component/Bg'

const Detail = () => {
  const [title] = React.useState('My Decision')
  const [details] = React.useState('This is a detailed description of the decision made. It contains all the important information and reasoning behind the choice.')

  return (
    <div>
      <div className="bg-black h-screen relative overflow-hidden">
        <Bg/>
        <div className="flex justify-center items-center min-h-screen relative z-10 p-4">
          <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
            {/* Title Section */}
            <div className="bg-white/5 border-b border-white/20 p-8">
              <h1 className="text-white text-4xl font-bold">{title}</h1>
            </div>

            {/* Detail Section */}
            <div className="p-8">
              <h2 className="text-white/60 text-sm font-medium uppercase tracking-wider mb-4">Details</h2>
              <p className="text-white text-lg leading-relaxed">
                {details}
              </p>
            </div>
          </div>
        </div>
    </div>
    </div>
  )
}

export default Detail