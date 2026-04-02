'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

function AnchorLogo() {
  return (
    <div style={{display:'flex',alignItems:'center',gap:'10px',justifyContent:'center'}}>
      <svg width="44" height="44" viewBox="0 0 60 60" fill="none">
        <circle cx="30" cy="12" r="5" stroke="#00c8e0" strokeWidth="2.5"/>
        <line x1="30" y1="17" x2="30" y2="48" stroke="#00c8e0" strokeWidth="3"/>
        <line x1="12" y1="25" x2="48" y2="25" stroke="#00c8e0" strokeWidth="2.5"/>
        <path d="M16 48 Q30 56 44 48" stroke="#00c8e0" strokeWidth="2.5"/>
        <path d="M14 46 L16 54 L30 50 L44 54 L46 46" stroke="#00c8e0" strokeWidth="2"/>
        <circle cx="30" cy="25" r="7" stroke="#c9a050" strokeWidth="1.5"/>
        <line x1="23" y1="25" x2="37" y2="25" stroke="#c9a050" strokeWidth="1.2"/>
        <line x1="30" y1="18" x2="30" y2="32" stroke="#c9a050" strokeWidth="1.2"/>
        <circle cx="30" cy="25" r="2.5" fill="#c9a050"/>
      </svg>
      <div>
        <div style={{fontFamily:'Georgia,serif',fontSize:'22px',fontWeight:700,color:'#f0f2f8',letterSpacing:'3px',lineHeight:1}}>ANCHOR</div>
        <div style={{fontFamily:'Georgia,serif',fontSize:'13px',color:'#c9a050',letterSpacing:'5px',lineHeight:1.3}}>BRANDS</div>
      </div>
    </div>
  )
}

export default function SellerLogin() {
  const router = useRouter()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '', storeName: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit() {
    setError('')
    if (!form.email || !form.password) { setError('Please fill in all fields'); return }
    if (mode === 'register' && !form.storeName) { setError('Please enter your store name'); return }

    setLoading(true)
    // Simulate login — replace with Supabase later
    setTimeout(() => {
      const seller = { id: '1', email: form.email, store_name: form.storeName || 'My Store' }
      localStorage.setItem('seller', JSON.stringify(seller))
      router.push('/seller/dashboard')
    }, 1000)
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div style={{minHeight:'100vh',background:'#060608',display:'flex',alignItems:'center',justifyContent:'center',padding:'20px',fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
      <div style={{width:'100%',maxWidth:'420px'}}>

        <div style={{marginBottom:'32px'}}>
          <AnchorLogo />
          <div style={{color:'#5a6080',fontSize:'13px',textAlign:'center',marginTop:'10px'}}>Seller Portal · List your devices</div>
        </div>

        <div style={{background:'#16181e',border:'1px solid #252830',borderRadius:'16px',padding:'32px'}}>

          <div style={{display:'flex',background:'#0f1014',borderRadius:'10px',padding:'4px',marginBottom:'24px'}}>
            {[['login','Sign In'],['register','Create Account']].map(([m,label]) => (
              <button key={m} onClick={() => setMode(m)} style={{
                flex:1,padding:'9px',borderRadius:'7px',border:'none',cursor:'pointer',fontSize:'13px',fontWeight:mode===m?700:400,
                background:mode===m?'#00c8e0':'transparent',
                color:mode===m?'#060608':'#9aa0b4',
                transition:'all 0.2s'
              }}>{label}</button>
            ))}
          </div>

          {error && (
            <div style={{background:'#c0202020',border:'1px solid #e0505050',color:'#e05050',padding:'10px 14px',borderRadius:'8px',marginBottom:'16px',fontSize:'13px'}}>
              {error}
            </div>
          )}

          {mode === 'register' && (
            <div style={{marginBottom:'16px'}}>
              <label style={{color:'#9aa0b4',fontSize:'12px',display:'block',marginBottom:'6px'}}>Store Name</label>
              <input
                placeholder="e.g. TechHub Nairobi"
                value={form.storeName}
                onChange={e => setForm({...form, storeName: e.target.value})}
                onKeyDown={handleKey}
                style={{width:'100%',background:'#0f1014',border:'1px solid #252830',borderRadius:'8px',padding:'11px 14px',color:'#f0f2f8',fontSize:'14px',outline:'none',boxSizing:'border-box'}}
              />
            </div>
          )}

          <div style={{marginBottom:'16px'}}>
            <label style={{color:'#9aa0b4',fontSize:'12px',display:'block',marginBottom:'6px'}}>Email Address</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              onKeyDown={handleKey}
              style={{width:'100%',background:'#0f1014',border:'1px solid #252830',borderRadius:'8px',padding:'11px 14px',color:'#f0f2f8',fontSize:'14px',outline:'none',boxSizing:'border-box'}}
            />
          </div>

          <div style={{marginBottom:'24px'}}>
            <label style={{color:'#9aa0b4',fontSize:'12px',display:'block',marginBottom:'6px'}}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              onKeyDown={handleKey}
              style={{width:'100%',background:'#0f1014',border:'1px solid #252830',borderRadius:'8px',padding:'11px 14px',color:'#f0f2f8',fontSize:'14px',outline:'none',boxSizing:'border-box'}}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{width:'100%',background: loading ? '#009ab0' : '#00c8e0',color:'#060608',border:'none',borderRadius:'8px',padding:'13px',fontWeight:700,fontSize:'15px',cursor:loading?'not-allowed':'pointer',transition:'background 0.2s'}}
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In →' : 'Create Account →'}
          </button>
        </div>

        <Link href="/" style={{display:'block',textAlign:'center',marginTop:'16px',color:'#9aa0b4',fontSize:'13px'}}>
          ← Back to marketplace
        </Link>
      </div>
    </div>
  )
}
