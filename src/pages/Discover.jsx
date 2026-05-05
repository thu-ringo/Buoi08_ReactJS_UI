import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DiscoverModal from '../components/DiscoverModal'
import { assets } from '../lib/assets'

export default function Discover() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(true)

  useEffect(() => {
    setOpen(true)
  }, [])

  function finish() {
    window.localStorage.setItem('chefify_discover_seen', '1')
    setOpen(false)
    navigate('/auth', { replace: true, state: { showLogin: true } })
  }

  return (
    <div className="w-full relative min-h-[860px] bg-gray-50 flex justify-center pt-8">
      {/* Background like the Visily screenshot: banner + cards behind the modal */}
      <div className="absolute inset-0 max-w-[1280px] mx-auto pointer-events-none p-8">
        <div className="w-full h-[520px] rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <img src={assets.dish} className="w-full h-full object-cover" alt="bg" />
        </div>
        <div className="mt-8 grid grid-cols-4 gap-6 opacity-70">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-64 bg-white rounded-2xl shadow-sm border border-gray-100"
            />
          ))}
        </div>
      </div>

      <DiscoverModal open={open} onClose={finish} onFinish={finish} />
    </div>
  )
}
