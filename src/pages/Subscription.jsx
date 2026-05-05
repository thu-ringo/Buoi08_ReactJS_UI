import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../lib/assets'

const plans = [
  {
    name: 'Starter',
    price: '$0',
    note: 'Free forever',
    features: ['Browse recipes', 'Basic filters', 'Save up to 10 recipes'],
    cta: 'Get started',
    variant: 'light',
  },
  {
    name: 'Plus',
    price: '$7.99',
    note: 'per month',
    features: ['Unlimited recipe box', 'Advanced filters', 'Weekly curated lists'],
    cta: 'Start Plus',
    variant: 'primary',
  },
  {
    name: 'Pro',
    price: '$12.99',
    note: 'per month',
    features: ['Everything in Plus', 'Meal plans', 'Shopping list export'],
    cta: 'Start Pro',
    variant: 'dark',
  },
]

export default function Subscription() {
  const navigate = useNavigate()

  return (
    <div className="w-full px-8 py-10">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="relative h-[260px]">
          <img src={assets.slides[1]} alt="Subscribe" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute inset-0 flex items-center px-10">
            <div className="max-w-[640px]">
              <h1 className="font-poppins text-[40px] leading-[52px] font-bold text-white">
                Cook smarter with Chefify
              </h1>
              <p className="text-white/90 text-[14px] leading-[22px] mt-3">
                Upgrade to unlock curated collections, advanced filters, and tools that make meal
                planning effortless.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <button
                  onClick={() => navigate('/auth', { state: { showSignup: true } })}
                  className="px-7 py-3.5 rounded-xl bg-primary-650 hover:bg-primary-600 text-white font-semibold transition-colors shadow-md"
                >
                  Create an account
                </button>
                <Link
                  to="/recipes"
                  className="px-7 py-3.5 rounded-xl bg-white/90 hover:bg-white text-neutral-900 font-semibold transition-colors"
                >
                  Browse recipes
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="p-10">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-poppins text-[28px] leading-[40px] font-bold text-neutral-900">
                Choose your plan
              </h2>
              <p className="text-gray-500 text-sm mt-1">Simple pricing, cancel anytime.</p>
            </div>
            <div className="text-sm text-gray-400">Prices shown in USD</div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {plans.map((plan) => {
              const isPrimary = plan.variant === 'primary'
              const isDark = plan.variant === 'dark'

              return (
                <div
                  key={plan.name}
                  className={[
                    'rounded-2xl border shadow-sm p-7',
                    isPrimary
                      ? 'bg-primary-150 border-primary-200'
                      : isDark
                        ? 'bg-[#1A1A1A] border-[#262A33]'
                        : 'bg-white border-gray-100',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={[
                        'font-poppins font-bold text-[18px]',
                        isDark ? 'text-white' : 'text-neutral-900',
                      ].join(' ')}
                    >
                      {plan.name}
                    </div>
                    {isPrimary && (
                      <span className="px-3 py-1 rounded-lg bg-white text-primary-500 text-xs font-semibold">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-5">
                    <div
                      className={[
                        'font-poppins font-bold text-[40px] leading-[52px]',
                        isDark ? 'text-white' : 'text-neutral-900',
                      ].join(' ')}
                    >
                      {plan.price}
                    </div>
                    <div className={isDark ? 'text-gray-300 text-sm' : 'text-gray-500 text-sm'}>
                      {plan.note}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <div
                          className={[
                            'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                            isDark ? 'bg-[#262A33] text-white' : 'bg-primary-150 text-primary-500',
                          ].join(' ')}
                        >
                          ✓
                        </div>
                        <span className={isDark ? 'text-gray-200 text-sm' : 'text-gray-600 text-sm'}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <button
                      onClick={() => navigate('/auth', { state: { showLogin: true } })}
                      className={[
                        'w-full py-3 rounded-xl font-semibold transition-colors',
                        isDark
                          ? 'bg-white text-neutral-900 hover:bg-gray-100'
                          : isPrimary
                            ? 'bg-primary-650 hover:bg-primary-600 text-white shadow-md'
                            : 'bg-primary-150 hover:bg-primary-200 text-primary-500',
                      ].join(' ')}
                    >
                      {plan.cta}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

