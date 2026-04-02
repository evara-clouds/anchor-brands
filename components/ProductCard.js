'use client'
import { useState } from 'react'

export default function ProductCard({ listing, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={() => onClick(listing)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`rounded-xl overflow-hidden cursor-pointer transition-all duration-300 border ${
        hovered 
          ? 'border-[#00c8e0]/40 -translate-y-1' 
          : 'border-[#252830]'
      } bg-[#12141a]`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={listing.image_url || 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=400'}
          alt={listing.model}
          className={`w-full h-full object-cover transition-transform duration-500 ${hovered ? 'scale-110' : 'scale-100'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#12141a]/80" />
        
        <div className="absolute top-2 left-2 flex gap-1">
          {listing.availability === 'import' && (
            <span className="bg-[#00a0b4]/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
              ✈️ IMPORT
            </span>
          )}
        </div>
        
        <div className="absolute top-2 right-2 bg-black/60 rounded px-2 py-0.5">
          <span className="text-gray-400 text-[10px]">{listing.category}</span>
        </div>
      </div>

      <div className="p-3">
        <h3 className="text-white font-semibold text-sm mb-1">{listing.model}</h3>
        <p className="text-gray-500 text-xs mb-2">
          {listing.storage} · {listing.condition}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-[#00c8e0] font-bold text-base">
            KES {listing.price?.toLocaleString()}
          </span>
          <span className="text-gray-600 text-[10px]">
            {listing.availability === 'local' ? '📍 Kenya' : '✈️ Import'}
          </span>
        </div>
      </div>
    </div>
  )
}
