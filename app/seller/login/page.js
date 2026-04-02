'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../../lib/supabase'
import bcrypt from 'bcryptjs'

export default function SellerLogin() {
  const router = useRouter()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '', storeName: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit() {
    setError(''); setLoading(true)
    
    if (mode === 'register') {
      const hash = await bcrypt.hash(form.password, 10)
      const { data, error } = await supabase
        .from('sellers')
        .insert({ email: form.email, password_hash: hash, store_name: form.storeName })
        .select()
      
      if (error) { setError(error.message); setLoading(false); return }
      localStorage.setItem('seller', JSON.stringify(data[0]))
      router.push('/seller/dashboard')
    } else {
      const { data } = await supabase
        .from('sellers')
        .select('*')
        .eq('email', form.email)
        .single()
      
      if (!data) { setError('Account not found'); setLoading(false); return }
      
      const valid = await bcrypt.compare(form.password, data.password_hash)
      if (!valid) { setError('Incorrect password'); setLoading(false); return }
      
      localStorage.setItem('seller', JSON.stringify(data))
      router.push('/seller/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#060608] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white tracking-widest">ANCHOR BRANDS</h1>
          <p className="text-gray-500 text-xs mt-1">Seller Portal</p>
        </div>

        <div className="bg-[#16181e] border border-[#252830] rounded-2xl p-6">
          <div className="flex gap-2 mb-6 bg-[#0f1014] rounded-lg p-1">
            {['login', 'register'].map(m => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
                  mode === m ? 'bg-[#00c8e0] text-black' : 'text-gray-500'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-500/30 text-red-400 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          {mode === 'register' && (
            <div className="mb-4">
              <label className="text-gray-400 text-xs block mb-1">Store Name</label>
              <input
                placeholder="e.g. TechHub Nairobi"
                value={form.storeName}
                onChange={e => setForm({...form, storeName: e.target.value})}
                className="w-full bg-[#0f1014] border border-[#252830] rounded-lg px-3 py-2.5 text-white text-sm outline-none"
              />
            </div>
          )}

          <div className="mb-4">
            <label className="text-gray-400 text-xs block mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              className="w-full bg-[#0f1014] border border-[#252830] rounded-lg px-3 py-2.5 text-white text-sm outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="text-gray-400 text-xs block mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              className="w-full bg-[#0f1014] border border-[#252830] rounded-lg px-3 py-2.5 text-white text-sm outline-none"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-[#00c8e0] text-black font-bold py-3 rounded-lg text-sm disabled:opacity-70"
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In →' : 'Create Account →'}
          </button>
        </div>

        <a href="/" className="block text-center mt-4 text-gray-500 text-sm hover:text-gray-300">
          ← Back to marketplace
        </a>
      </div>
    </div>
  )
}
