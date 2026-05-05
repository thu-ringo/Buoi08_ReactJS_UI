import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../lib/assets'

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="w-full px-8 py-10">
      <div className="grid grid-cols-[360px_1fr] gap-8">
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 self-start sticky top-[100px]">
          <div className="flex items-center gap-4">
            <img
              src={assets.avatar}
              alt="Avatar"
              className="w-14 h-14 rounded-full object-cover bg-gray-100"
            />
            <div>
              <div className="font-poppins font-bold text-[18px] text-neutral-900">Welcome back</div>
              <div className="text-sm text-gray-400">demo.user@chefify.com</div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <Link
              to="/recipe-box"
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
            >
              <span className="text-sm font-semibold text-neutral-900">Your Recipe Box</span>
              <span className="text-sm text-gray-400">→</span>
            </Link>
            <Link
              to="/subscribe"
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-primary-150 hover:bg-primary-200 transition-colors border border-primary-200"
            >
              <span className="text-sm font-semibold text-primary-500">Manage Subscription</span>
              <span className="text-sm text-primary-500">→</span>
            </Link>
            <Link
              to="/recipes"
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100"
            >
              <span className="text-sm font-semibold text-neutral-900">Browse Recipes</span>
              <span className="text-sm text-gray-400">→</span>
            </Link>
          </div>

          <button
            onClick={() => navigate('/auth', { state: { showLogin: true } })}
            className="mt-8 w-full px-6 py-3 rounded-xl bg-primary-650 hover:bg-primary-600 text-white font-semibold transition-colors shadow-md"
          >
            Re-open Login
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8">
            <h1 className="font-poppins text-[32px] leading-[48px] font-bold text-neutral-900">
              Dashboard
            </h1>
            <p className="text-gray-500 text-sm mt-2 max-w-[720px]">
              This page is a desktop-first mock dashboard for the Chefify flow. It keeps the same
              spacing, radius, borders, and typography used across the UI kit.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-7">
              <div className="text-xs text-gray-400 mb-2">Saved recipes</div>
              <div className="font-poppins font-bold text-[34px] leading-[44px] text-neutral-900">
                12
              </div>
              <div className="text-sm text-gray-500 mt-1">Recipes in your box</div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-7">
              <div className="text-xs text-gray-400 mb-2">Current plan</div>
              <div className="font-poppins font-bold text-[34px] leading-[44px] text-neutral-900">
                Plus
              </div>
              <div className="text-sm text-gray-500 mt-1">Renews in 12 days</div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-7">
              <div className="text-xs text-gray-400 mb-2">Weekly picks</div>
              <div className="font-poppins font-bold text-[34px] leading-[44px] text-neutral-900">
                5
              </div>
              <div className="text-sm text-gray-500 mt-1">New recommendations</div>
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-poppins font-bold text-[18px] text-neutral-900">
                Recommended this week
              </h2>
              <Link to="/recipes" className="text-sm text-primary-500 font-semibold hover:underline">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {[
                { img: assets.nothing, title: 'Quick dinner ideas', meta: 'Under 30 minutes' },
                { img: assets.slides[1], title: 'Healthy bowls', meta: 'Fresh & filling' },
                { img: assets.recipes.cabbageSalad, title: 'Weekend comfort', meta: 'Cozy favorites' },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-gray-100 shadow-sm overflow-hidden bg-white"
                >
                  <div className="h-[150px] overflow-hidden bg-gray-50 flex items-center justify-center">
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="font-bold text-neutral-900">{card.title}</div>
                    <div className="text-sm text-gray-500 mt-1">{card.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

