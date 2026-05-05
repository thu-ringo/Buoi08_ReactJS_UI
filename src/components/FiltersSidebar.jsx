import React from 'react'

function StarsRow({ filled }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={[
            'text-lg leading-none',
            i < filled ? 'text-[#FFB636]' : 'text-gray-200',
          ].join(' ')}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function FiltersSidebar() {
  return (
    <div className="w-[280px] flex-shrink-0 border border-gray-100 rounded-2xl py-6 px-5 bg-white self-start sticky top-[100px] shadow-sm">
      <div className="flex items-center gap-3 font-bold text-[15px] mb-8 font-poppins text-neutral-900">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="4" y1="21" x2="4" y2="14"></line>
          <line x1="4" y1="10" x2="4" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12" y2="3"></line>
          <line x1="20" y1="21" x2="20" y2="16"></line>
          <line x1="20" y1="12" x2="20" y2="3"></line>
          <line x1="1" y1="14" x2="7" y2="14"></line>
          <line x1="9" y1="8" x2="15" y2="8"></line>
          <line x1="17" y1="16" x2="23" y2="16"></line>
        </svg>
        FILTERS
      </div>

      <div className="mb-8 pl-1">
        <div className="flex justify-between items-center mb-5 cursor-pointer">
          <h4 className="font-bold text-[15px] text-neutral-900">Type</h4>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary-500"
          >
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-[14px] text-gray-500">
          <label className="flex items-center gap-2.5 cursor-pointer hover:text-primary-500 transition-colors">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
            />
            Pan-fried
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer hover:text-primary-500 transition-colors">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
            />
            Stir-fried
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer hover:text-primary-500 transition-colors">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
              defaultChecked
            />
            Grilled
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer hover:text-primary-500 transition-colors">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
              defaultChecked
            />
            Roasted
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer hover:text-primary-500 transition-colors">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
            />
            Sauteed
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer hover:text-primary-500 transition-colors">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
            />
            Baked
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer hover:text-primary-500 transition-colors">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
            />
            Steamed
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer hover:text-primary-500 transition-colors">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
            />
            Stewed
          </label>
        </div>
      </div>

      <hr className="border-gray-50 my-6" />

      <div className="mb-8 pl-1">
        <div className="flex justify-between items-center mb-6 cursor-pointer">
          <h4 className="font-bold text-[15px] text-neutral-900">Time</h4>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary-500"
          >
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </div>
        <div className="px-2 mt-4">
          <div className="relative w-full h-1 bg-primary-150 rounded-full mb-2">
            <div className="absolute left-[20%] right-[30%] h-full bg-primary-500 rounded-full"></div>
            <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary-500 rounded-full cursor-pointer shadow-sm hover:scale-110 transition-transform"></div>
            <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary-500 rounded-full cursor-pointer shadow-sm hover:scale-110 transition-transform"></div>
          </div>
          <div className="flex justify-between text-[11px] text-gray-400 mt-[14px] relative">
            <span className="absolute left-[8%]">30 minutes</span>
            <span className="absolute right-[12%]">50 minutes</span>
          </div>
        </div>
      </div>

      <hr className="border-gray-50 my-8" />

      <div className="mb-10 pl-1">
        <div className="flex justify-between items-center mb-5 cursor-pointer">
          <h4 className="font-bold text-[15px] text-neutral-900">Rating</h4>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary-500"
          >
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </div>
        <div className="flex flex-col gap-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
            />
            <StarsRow filled={5} />
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
            />
            <StarsRow filled={4} />
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
              defaultChecked
            />
            <StarsRow filled={3} />
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
              defaultChecked
            />
            <StarsRow filled={2} />
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="accent-primary-500 w-[18px] h-[18px] rounded-sm border-gray-300"
              defaultChecked
            />
            <StarsRow filled={1} />
          </label>
        </div>
      </div>

      <button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3.5 rounded-xl transition-colors text-[15px] shadow-sm">
        Apply
      </button>
    </div>
  )
}

