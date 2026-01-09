import React, { useState } from 'react'
import Bg from '../component/Bg'
import { useNavigate } from 'react-router-dom'

const Input = () => {
  const navigate = useNavigate()
  const [decision, setDecision] = useState('')
  const [reason, setReason] = useState('')
  const [option, setOption] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log({ decision, reason, option })
  }

  return (
    <div>
      <div className="bg-black h-screen relative overflow-hidden">
      <Bg />
      <div className="flex justify-center items-center min-h-screen relative z-10">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-white text-3xl font-bold mb-8 text-center">Add Information</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Decision Input */}
            <div>
              <label className="text-white/60 text-sm font-medium uppercase tracking-wider block mb-2">Decision</label>
              <input
                type="text"
                value={decision}
                onChange={(e) => setDecision(e.target.value)}
                placeholder="Enter decision..."
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-all"
              />
            </div>

            {/* Reason Input */}
            <div>
              <label className="text-white/60 text-sm font-medium uppercase tracking-wider block mb-2">Reason</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason..."
                rows="4"
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-all resize-none"
              />
            </div>

            {/* Option Input */}
            <div>
              <label className="text-white/60 text-sm font-medium uppercase tracking-wider block mb-2">Option</label>
              <input
                type="text"
                value={option}
                onChange={(e) => setOption(e.target.value)}
                placeholder="Enter option..."
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-all"
              />
            </div>

            {/* Submit Button */}
            <button onClick={() => navigate('/Unautho')}
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-lg shadow-blue-500/50 hover:shadow-blue-500/80 mt-8"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Input