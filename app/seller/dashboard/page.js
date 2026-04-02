'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../../lib/supabase'

export default function SellerDashboard() {
  const router = useRouter()
  const [seller, setSeller] = useState(null)
  const [listings, setListings] = useState([])
  const [tab, setTab] = useState('listings')
  const [form, setForm] = useState({
    model: '', category: 'iPhone', storage: '', color: '',
    condition: 'Brand New', price: '', availability: 'local',
    description: '', phone: '', whatsapp: '', image_url: ''
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const s = localStorage.getItem('seller')
    if (!s) { router.push('/seller/login'); return }
    const sellerData = JSON.parse(s)
    setSeller(sellerData)
    fetchMyListings(sellerData.id)
  }, [])

  async function fetchMyListings(sellerId) {
    const { data } = await supabase
      .from('listings')
      .select('*')
      .eq('seller_id', sellerId)
      .order('created_at', { ascending: false })
    if (data) setListings(data)
  }

  async function addListing() {
    if (!form.model || !form.price) return
    setSaving(true)
    const { error } = await supabase.from('listings').insert({
      ...form,
      price: parseInt(form.price),
      seller_id: seller.id,
    })
    if (!error) {
      fetchMyListings(seller.id)
      setTab('listings')
      setForm({ model:'',category:'iPhone',storage:'',color:'',condition:'Brand New',price:'',availability:'local',description:'',phone:'',whatsapp:'',image_url:'' })
    }
    setSaving(false)
  }

  async function removeListing(id) {
    await supabase.from('listings').delete().eq('id', id)
    setListings(listings.filter(l => l.id !== id))
  }

  async function toggleAvailable(id, current) {
    await supabase.from('listings').update({ is_available: !current }).eq('id', id)
    fetchMyListings(seller.id)
  }

  function logout() {
    localStorage.removeItem('seller')
    router.push('/')
  }

  if (!seller) return <div className="min-h-screen bg-[#060608] flex items-center justify-center text-white">Loading...</div>

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      <div className="bg-[#0f1014] border-b border-[#252830] px-4 py-3 flex items-center justify-between">
        <div>
          <span className="text-[#00c8e0] font-bold text-lg">ANCHOR BRANDS</span>
          <span className="text-gray-500 text-sm ml-3">· {seller.store_name}</span>
        </div>
        <div className="flex gap-2">
          {[['listings', '📋 Listings'], ['add', '＋ Add Listing']].map(([v, label]) => (
            <button key={v} onClick={() => setTab(v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                tab === v ? 'bg-[#00c8e0] text-black border-[#00c8e0]' : 'border-[#252830] text-gray-400'
              }`}>
              {label}
            </button>
          ))}
          <button onClick={logout} className="px-3 py-1.5 rounded-lg text-xs text-gray-500 border border-[#252830]">
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4">
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            ['Total Listings', listings.length, '#00c8e0'],
            ['Active', listings.filter(l => l.is_available).length, '#40c870'],
            ['Est. Value', 'KES ' + listings.reduce((s,l)=>s+l.price,0).toLocaleString(), '#c9a050']
          ].map(([label, val, color]) => (
            <div key={label} className="bg-[#16181e] border border-[#252830] rounded-xl p-4">
              <div className="text-gray-500 text-xs mb-1">{label}</div>
              <div className="font-bold text-xl" style={{color}}>{val}</div>
            </div>
          ))}
        </div>

        {tab === 'listings' && (
          <div className="space-y-3">
            {listings.length === 0 ? (
              <div className="text-center py-16 text-gray-600">
                <div className="text-4xl mb-3">📱</div>
                No listings yet. Add your first one!
              </div>
            ) : listings.map(l => (
              <div key={l.id} className="bg-[#16181e] border border-[#252830] rounded-xl p-4 flex gap-4 items-center">
                <img
                  src={l.image_url || 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=80'}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="font-semibold text-sm">{l.model}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{l.storage} · {l.condition} · {l.category}</div>
                  <div className="text-[#00c8e0] font-bold mt-1">KES {l.price?.toLocaleString()}</div>
                </div>
                <div className="flex flex-col gap-2 items-end">
                  <button
                    onClick={() => toggleAvailable(l.id, l.is_available)}
                    className={`text-xs px-3 py-1 rounded-full border ${
                      l.is_available
                        ? 'border-green-800 text-green-400 bg-green-900/20'
                        : 'border-gray-700 text-gray-500'
                    }`}
                  >
                    {l.is_available ? '● Active' : '○ Hidden'}
                  </button>
                  <button
                    onClick={() => removeListing(l.id)}
                    className="text-xs px-3 py-1 rounded border border-red-800/40 text-red-400"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'add' && (
          <div className="max-w-xl">
            <div className="bg-[#16181e] border border-[#252830] rounded-xl p-5">
              <div className="grid grid-cols-2 gap-x-4">
                {[
                  ['Model Name *', 'model', 'text', null],
                  ['Category', 'category', 'select', ['iPhone', 'Samsung', 'PC']],
                  ['Storage / Specs', 'storage', 'text', null],
                  ['Color', 'color', 'text', null],
                  ['Condition', 'condition', 'select', ['Brand New', 'New (Sealed)', 'Ex-UK Grade A', 'Ex-UK Grade B', 'Ex-US Like New', 'Refurbished']],
                  ['Price (KES) *', 'price', 'number', null],
                  ['Availability', 'availability', 'select', ['local', 'import']],
                  ['Image URL', 'image_url', 'text', null],
                  ['Phone Number', 'phone', 'text', null],
                  ['WhatsApp Number', 'whatsapp', 'text', null],
                ].map(([label, key, type, opts]) => (
                  <div key={key} className="mb-3">
                    <label className="text-gray-500 text-xs block mb-1">{label}</label>
                    {opts ? (
                      <select
                        value={form[key]}
                        onChange={e => setForm({...form, [key]: e.target.value})}
                        className="w-full bg-[#0f1014] border border-[#252830] rounded-lg px-3 py-2 text-white text-xs"
                      >
                        {opts.map(o => <option key={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input
                        type={type}
                        value={form[key]}
                        onChange={e => setForm({...form, [key]: e.target.value})}
                        className="w-full bg-[#0f1014] border border-[#252830] rounded-lg px-3 py-2 text-white text-xs"
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="mb-4">
                <label className="text-gray-500 text-xs block mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm({...form, description: e.target.value})}
                  rows={3}
                  className="w-full bg-[#0f1014] border border-[#252830] rounded-lg px-3 py-2 text-white text-xs resize-none"
                />
              </div>
              <button
                onClick={addListing}
                disabled={saving}
                className="bg-[#00c8e0] text-black font-bold px-6 py-3 rounded-lg text-sm disabled:opacity-70"
              >
                {saving ? 'Publishing...' : 'Publish Listing →'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
