import React from 'react'

const Profile = () => {
  return (
    <div className="flex justify-center items-center h-auto">
        <div className="w-80 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300">
            {/* Name Section */}
            <div className="mb-6 pb-6 border-b border-white/20">
               likun <p className="text-white/60 text-sm font-medium uppercase tracking-wider mb-2">Name</p>
                <p className="text-white text-xl font-semibold">John Doe</p>
            </div>
            
            {/* Email Section */}
            <div> dinesh
                <p className="text-white/60 text-sm font-medium uppercase tracking-wider mb-2">Email</p>
                <p className="text-white text-lg break-all">john@example.com</p>
            </div>
        </div>
    </div>
  )
}

export default Profile