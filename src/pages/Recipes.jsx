import React, { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import FiltersSidebar from '../components/FiltersSidebar'
import RecipeCard from '../components/RecipeCard'
import { mockRecipes } from '../data/mockRecipes'
import { assets } from '../lib/assets'

function normalizeQuery(value) {
  return (value || '').trim().toLowerCase()
}

export default function Recipes() {
  const [searchParams] = useSearchParams()
  const query = normalizeQuery(searchParams.get('q'))

  const results = useMemo(() => {
    if (!query) return mockRecipes
    return mockRecipes.filter((recipe) => {
      const haystack = `${recipe.title} ${recipe.tags?.join(' ')}`.toLowerCase()
      return haystack.includes(query)
    })
  }, [query])

  if (query && results.length === 0) {
    return (
      <div className="w-full px-8 py-10">
        <div className="flex gap-8">
          <FiltersSidebar />
          <div className="flex-1">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-10 text-center">
              <img
                src={assets.nothing}
                alt="No results"
                className="w-[220px] mx-auto mb-6 opacity-80"
              />
              <h1 className="font-poppins text-[28px] leading-[40px] font-bold text-neutral-900 mb-3">
                No results for “{searchParams.get('q')}”
              </h1>
              <p className="text-gray-500 text-[14px] leading-[22px] max-w-[520px] mx-auto mb-8">
                Try a different keyword, remove filters, or browse our popular recipes.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link
                  to="/recipes"
                  className="px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold transition-colors shadow-sm"
                >
                  Browse all recipes
                </Link>
                <Link
                  to="/recipes/empty"
                  className="px-6 py-3 rounded-xl bg-primary-150 hover:bg-primary-200 text-primary-500 font-semibold transition-colors"
                >
                  See empty state
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full px-8 py-10">
      <div className="mb-8 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="relative h-[170px]">
          <img src={assets.bannerSnackCakes} alt="Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 flex items-end p-8">
            <div>
              <h1 className="font-poppins text-[28px] leading-[40px] font-bold text-white">
                {query ? `Results for “${searchParams.get('q')}”` : 'What to cook'}
              </h1>
              <p className="text-white/90 text-[14px] leading-[22px] mt-1">
                Discover recipes curated for your next meal.
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between px-8 py-4">
          <div className="text-sm text-gray-500">
            Showing <span className="font-semibold text-neutral-900">{results.length}</span> recipes
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">Sort</span>
            <select className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-200">
              <option>Most popular</option>
              <option>Highest rating</option>
              <option>Quickest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        <FiltersSidebar />
        <div className="flex-1">
          <div className="grid grid-cols-3 gap-6">
            {results.map((recipe) => (
              <Link key={recipe.id} to={`/recipes/${recipe.id}`} className="block">
                <RecipeCard image={recipe.image} title={recipe.title} time={recipe.time} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

