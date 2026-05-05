import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { mockRecipes } from '../data/mockRecipes'

function Stars({ value }) {
  const full = Math.round(value || 0)
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < full ? 'text-[#FFB636]' : 'text-gray-200'}>
          ★
        </span>
      ))}
      <span className="ml-2 text-sm text-gray-400">{value?.toFixed?.(1) ?? '—'}</span>
    </div>
  )
}

export default function RecipeDetail() {
  const { id } = useParams()
  const recipe = useMemo(() => mockRecipes.find((r) => r.id === id), [id])
  const [checked, setChecked] = useState({})

  if (!recipe) {
    return (
      <div className="w-full px-8 py-12">
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-10">
          <h1 className="font-poppins text-[28px] leading-[40px] font-bold text-neutral-900">
            Recipe not found
          </h1>
          <p className="text-gray-500 text-sm mt-2">Try browsing recipes instead.</p>
          <Link
            to="/recipes"
            className="inline-block mt-6 px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold transition-colors shadow-sm"
          >
            Go to recipes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full px-8 py-10">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-[520px_1fr] gap-0">
          <div className="relative h-[420px]">
            <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute bottom-6 left-6 flex items-center gap-3">
              <span className="px-3 py-1 bg-primary-150 text-primary-500 text-xs font-semibold rounded-lg">
                {recipe.time}
              </span>
              <span className="px-3 py-1 bg-white/90 text-neutral-900 text-xs font-semibold rounded-lg">
                {recipe.tags?.[0] ?? 'Recipe'}
              </span>
            </div>
          </div>

          <div className="p-10">
            <Link to="/recipes" className="text-sm text-gray-400 hover:text-primary-500">
              ← Back to results
            </Link>
            <h1 className="font-poppins text-[32px] leading-[48px] font-bold text-neutral-900 mt-3">
              {recipe.title}
            </h1>
            <p className="text-gray-500 text-[14px] leading-[22px] mt-2 max-w-[560px]">
              {recipe.description}
            </p>

            <div className="mt-5 flex items-center justify-between">
              <Stars value={recipe.rating} />
              <button className="px-5 py-2.5 rounded-xl bg-primary-150 hover:bg-primary-200 text-primary-500 font-semibold transition-colors flex items-center gap-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
                Save to box
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h2 className="font-poppins font-bold text-[18px] text-neutral-900 mb-4">
                  Ingredients
                </h2>
                <div className="flex flex-col gap-3">
                  {recipe.ingredients.map((item) => (
                    <label key={item} className="flex items-start gap-3 text-sm text-gray-600">
                      <input
                        type="checkbox"
                        checked={!!checked[item]}
                        onChange={(e) => setChecked((s) => ({ ...s, [item]: e.target.checked }))}
                        className="mt-0.5 w-5 h-5 accent-primary-500"
                      />
                      <span className={checked[item] ? 'line-through text-gray-400' : ''}>
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="font-poppins font-bold text-[18px] text-neutral-900 mb-4">
                  Instructions
                </h2>
                <ol className="space-y-4">
                  {recipe.steps.map((step, idx) => (
                    <li key={step} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary-150 text-primary-500 flex items-center justify-center font-bold text-sm shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-6">
        {mockRecipes
          .filter((r) => r.id !== recipe.id)
          .slice(0, 3)
          .map((r) => (
            <Link
              key={r.id}
              to={`/recipes/${r.id}`}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden group"
            >
              <div className="h-[170px] overflow-hidden">
                <img
                  src={r.image}
                  alt={r.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <div className="text-xs text-gray-400 mb-2">{r.time}</div>
                <div className="font-bold text-neutral-900 group-hover:text-primary-500 transition-colors">
                  {r.title}
                </div>
              </div>
            </Link>
          ))}
      </div>
    </div>
  )
}

