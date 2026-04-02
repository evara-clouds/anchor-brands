'use client'
import { useState } from 'react'

export default function ProductModal({ listing, onClose }) {
  const [showContact, setShowContact] = useState(false)

  if (!listing) return null

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-[#16181e] border border-[#252830] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="relative">
          <img
            src={listing.image_url || 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=800'}
            alt={listing.model}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
          <button onClick={onClose} className="absolute top-4 right-4 bg-black/60 rounded-full p-2 hover:bg-black/80">
            ✕
          </button>
        </div>
        
        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-2">{listing.model}</h2>
          <div className="flex gap-2 mb-4">
            <span className="text-[#00c8e0] font-bold text-xl">KES {listing.price?.toLocaleString()}</span>
            <span className="bg-[#252830] px-2 py-1 rounded text-xs text-gray-400">{listing.condition}</span>
            <span className="bg-[#252830] px-2 py-1 rounded text-xs text-gray-400">{listing.availability === 'local' ? '📍 Kenya' : '✈️ Import'}</span>
          </div>
          
          <div className="space-y-3 text-sm">
            <p><span className="text-gray-500">Storage:</span> {listing.storage}</p>
            <p><span className="text-gray-500">Color:</span> {listing.color}</p>
            <p><span className="text-gray-500">Category:</span> {listing.category}</p>
            <p><span className="text-gray-500">Description:</span> {listing.description || 'No description provided'}</p>
          </div>
          
          <div className="mt-6">
            {!showContact ? (
              <button
                onClick={() => setShowContact(true)}
                className="w-full bg-[#00c8e0] text-black font-bold py-3 rounded-lg"
              >
                Contact Seller
              </button>
            ) : (
              <div className="space-y-3">
                <p className="text-gray-400 text-center text-sm">Contact the seller directly:</p>
                {listing.phone && (
                  <a href={`tel:${listing.phone}`} className="block bg-[#252830] text-center py-2 rounded-lg text-white hover:bg-[#323842]">
                    📞 Call: {listing.phone}
                  </a>
                )}
                {listing.whatsapp && (
                  <a href={`https://wa.me/${listing.whatsapp}`} target="_blank" className="block bg-[#25D366] text-center py-2 rounded-lg text-white font-semibold">
                    💬 WhatsApp: {listing.whatsapp}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
