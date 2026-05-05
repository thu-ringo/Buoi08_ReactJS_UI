import React from 'react';

export default function RecipeCard({ image, title, time }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-4 group">
      <div className="w-full aspect-[4/3] rounded-xl overflow-hidden relative">
         <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
         <button className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-primary-500 shadow hover:bg-primary-50 transition-colors z-10">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
         </button>
      </div>
      <div>
         <h3 className="font-bold text-neutral-900 text-[15px] mb-2 leading-tight min-h-[40px] group-hover:text-primary-500 transition-colors">{title}</h3>
         <span className="inline-block px-3 py-1 bg-primary-150 text-primary-500 text-xs font-semibold rounded-lg">{time}</span>
      </div>
    </div>
  );
}
