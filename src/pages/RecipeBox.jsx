import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard'
import { mockRecipes } from '../data/mockRecipes'
import { assets } from '../lib/assets'

export default function RecipeBox() {
  const saved = useMemo(() => mockRecipes.slice(0, 4), [])

  return (
    <div className="w-full px-8 py-10">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-poppins text-[32px] leading-[48px] font-bold text-neutral-900">
              Your Recipe Box
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Saved recipes and quick access to your favorites.
            </p>
          </div>
          <Link
            to="/recipes"
            className="px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold transition-colors shadow-sm"
          >
            Find more recipes
          </Link>
        </div>
      </div>

      {saved.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-12 text-center">
          <img
            src={assets.nothing}
            alt="Empty box"
            className="w-[360px] mx-auto mb-6 opacity-90"
          />
          <h2 className="font-poppins text-[24px] leading-[36px] font-bold text-neutral-900">
            Nothing saved yet
          </h2>
          <p className="text-gray-500 text-sm mt-2 max-w-[520px] mx-auto">
            Save recipes to build your own cooking list.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-6">
          {saved.map((recipe) => (
            <Link key={recipe.id} to={`/recipes/${recipe.id}`} className="block">
              <RecipeCard image={recipe.image} title={recipe.title} time={recipe.time} />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
