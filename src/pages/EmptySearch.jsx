import React from 'react'
import { Link } from 'react-router-dom'
import FiltersSidebar from '../components/FiltersSidebar'
import { assets } from '../lib/assets'

export default function EmptySearch() {
  return (
    <div className="w-full px-8 py-10">
      <div className="flex gap-8">
        <FiltersSidebar />
        <div className="flex-1">
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-12">
            <div className="flex items-start gap-10">
              <div className="flex-1">
                <h1 className="font-poppins text-[32px] leading-[48px] font-bold text-neutral-900">
                  We couldn’t find any recipes
                </h1>
                <p className="text-gray-500 text-[14px] leading-[22px] mt-3 max-w-[560px]">
                  This is the dedicated empty state page. In the real app, you’ll see this when your
                  filters or search keyword return no matches.
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <Link
                    to="/recipes"
                    className="px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold transition-colors shadow-sm"
                  >
                    Back to recipes
                  </Link>
                  <Link
                    to="/subscribe"
                    className="px-6 py-3 rounded-xl bg-primary-150 hover:bg-primary-200 text-primary-500 font-semibold transition-colors"
                  >
                    Subscribe for more
                  </Link>
                </div>
              </div>

              <div className="w-[340px] shrink-0">
                <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                  <img src={assets.slides[0]} alt="Empty" className="w-full h-[240px] object-cover" />
                  <div className="p-5">
                    <div className="text-xs text-gray-400 mb-2">Suggestions</div>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>Try shorter keywords</li>
                      <li>Remove one filter at a time</li>
                      <li>Browse popular collections</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

