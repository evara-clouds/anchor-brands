'use client'
import { useState } from 'react'

export default function Navbar({ onSearch }) {
  const [search, setSearch] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch(search)
  }

  return (
    <nav className="bg-[#0f1014] border-b border-[#252830] px-4 py-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-[#00c8e0] font-bold text-xl">ANCHOR</span>
          <span className="text-white font-bold text-xl">BRANDS</span>
        </div>
        
        <form onSubmit={handleSearch} className="flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search iPhone, Samsung, PC..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#16181e] border border-[#252830] rounded-lg px-4 py-2 text-sm text-white w-full sm:w-64 focus:outline-none focus:border-[#00c8e0]"
          />
          <button type="submit" className="bg-[#00c8e0] text-black px-4 py-2 rounded-lg text-sm font-semibold">
            Search
          </button>
        </form>
        
        <a href="/seller/login" className="text-gray-400 hover:text-white text-sm transition-colors">
          Seller Portal →
        </a>
      </div>
    </nav>
  )
}
