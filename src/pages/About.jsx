import React from 'react'
import { assets } from '../lib/assets'

export default function About() {
  return (
    <div className="w-full px-8 py-12">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="relative h-[220px]">
          <img src={assets.slides[2]} alt="About" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 flex items-end p-10">
            <h1 className="font-poppins text-[36px] leading-[48px] font-bold text-white">
              About Chefify
            </h1>
          </div>
        </div>
        <div className="p-10">
          <p className="text-gray-600 text-[14px] leading-[24px] max-w-[820px]">
            Chefify is a desktop-first mock UI built from the provided PDF/Visily design. This page
            exists so the header navigation doesn’t route to a dead link while you continue
            implementing the rest of the flow.
          </p>
        </div>
      </div>
    </div>
  )
}

