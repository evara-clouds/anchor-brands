'use client'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import Navbar from '../components/Navbar'

export default function Home() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('All')
  const [availability, setAvailability] = useState('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetchListings()
  }, [])

  async function fetchListings() {
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .eq('is_available', true)
      .order('created_at', { ascending: false })
    
    if (data) setListings(data)
    setLoading(false)
  }

  const filtered = listings.filter(l => {
    const matchCat = category === 'All' || l.category === category
    const matchAvail = availability === 'All' || l.availability === availability
    const matchSearch = !search || 
      l.model.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchAvail && matchSearch
  })

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <Navbar onSearch={setSearch} />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#0f1014] to-[#0a0c12] border-b border-[#252830] py-12 text-center px-4">
        <p className="text-[#00c8e0] text-xs tracking-widest font-semibold mb-3">
          KENYA'S TRUSTED TECH MARKETPLACE
        </p>
        <h1 className="text-4xl md:text-5xl font-black mb-4">
          Find Your Perfect{' '}
          <span className="text-[#00c8e0]">Phone</span> or{' '}
          <span className="text-[#c9a050]">PC</span>
        </h1>
        <p className="text-gray-400 max-w-md mx-auto">
          Samsung, iPhone & PCs — available in Kenya or direct import. 
          Verified sellers with real contacts.
        </p>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2">
          {['All', 'iPhone', 'Samsung', 'PC'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                category === cat 
                  ? 'bg-[#00c8e0] text-black font-bold' 
                  : 'bg-[#16181e] text-gray-400 border border-[#252830]'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="text-gray-600 px-1">|</span>
          {[['All', 'All Sources'], ['local', '📍 In Kenya'], ['import', '✈️ Import']].map(([val, label]) => (
            <button
              key={val}
              onClick={() => setAvailability(val)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                availability === val
                  ? 'bg-[#c9a050]/20 text-[#c9a050] border border-[#c9a050] font-bold'
                  : 'bg-[#16181e] text-gray-400 border border-[#252830]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Listings Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading listings...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(listing => (
              <ProductCard 
                key={listing.id} 
                listing={listing} 
                onClick={setSelected} 
              />
            ))}
          </div>
        )}
      </div>

      {selected && (
        <ProductModal listing={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
