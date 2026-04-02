'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const EMPTY_FORM = {
  model: '', category: 'iPhone', storage: '', color: '',
  condition: 'Brand New', price: '', availability: 'local',
  description: '', phone: '', whatsapp: '', image_url: ''
}

export default function SellerDashboard() {
  const router = useRouter()
  const [seller, setSeller] = useState(null)
  const [listings, setListings] = useState([])
  const [tab, setTab] = useState('listings')
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const s = localStorage.getItem('seller')
    if (!s) { router.push('/seller/login'); return }
    setSeller(JSON.parse(s))

    // Load sample listings for demo
    setListings([
      { id:1, model:'iPhone 15 Pro Max', category:'iPhone', storage:'256GB', condition:'New (Sealed)', price:185000, availability:'local', image_url:'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=80' },
      { id:2, model:'Galaxy S24 Ultra', category:'Samsung', storage:'512GB', condition:'Brand New', price:165000, availability:'import', image_url:'https://images.unsplash.com/photo-1706041747590-58ec03d5db08?w=80' },
    ])
  }, [])

  function addListing() {
    if (!form.model || !form.price) return
    setSaving(true)
    setTimeout(() => {
      const newListing = { ...form, id: Date.now(), price: parseInt(form.price) }
      setListings(prev => [newListing, ...prev])
      setSaved(true)
      setForm(EMPTY_FORM)
      setSaving(false)
      setTimeout(() => { setSaved(false); setTab('listings') }, 1500)
    }, 800)
  }

  function removeListing(id) {
    setListings(prev => prev.filter(l => l.id !== id))
  }

  function logout() {
    localStorage.removeItem('seller')
    router.push('/')
  }

  if (!seller) return (
    <div style={{minHeight:'100vh',background:'#060608',display:'flex',alignItems:'center',justifyContent:'center',color:'#9aa0b4'}}>
      Loading...
    </div>
  )

  const inputStyle = {
    width:'100%',background:'#0f1014',border:'1px solid #252830',borderRadius:'8px',
    padding:'10px 12px',color:'#f0f2f8',fontSize:'13px',outline:'none',boxSizing:'border-box'
  }

  function Field({ label, fkey, type='text', opts }) {
    return (
      <div style={{marginBottom:'14px'}}>
        <label style={{color:'#9aa0b4',fontSize:'11px',display:'block',marginBottom:'5px'}}>{label}</label>
        {opts ? (
          <select value={form[fkey]} onChange={e => setForm({...form,[fkey]:e.target.value})} style={inputStyle}>
            {opts.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        ) : type === 'textarea' ? (
          <textarea value={form[fkey]} onChange={e => setForm({...form,[fkey]:e.target.value})} rows={3}
            style={{...inputStyle, resize:'vertical'}} />
        ) : (
          <input type={type} value={form[fkey]} onChange={e => setForm({...form,[fkey]:e.target.value})} style={inputStyle} />
        )}
      </div>
    )
  }

  return (
    <div style={{minHeight:'100vh',background:'#060608',color:'#f0f2f8',fontFamily:"'Segoe UI',system-ui,sans-serif"}}>

      {/* Header */}
      <div style={{background:'#0f1014',borderBottom:'1px solid #252830',padding:'12px 20px'}}>
        <div style={{maxWidth:'1000px',margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'10px'}}>
          <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
            <span style={{fontFamily:'Georgia,serif',fontSize:'18px',fontWeight:700,color:'#f0f2f8',letterSpacing:'2px'}}>ANCHOR BRANDS</span>
            <span style={{color:'#5a6080',fontSize:'13px'}}>· {seller.store_name}</span>
          </div>
          <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
            {[['listings','📋 Listings'],['add','＋ Add Listing']].map(([v,label]) => (
              <button key={v} onClick={() => setTab(v)} style={{
                background: tab===v ? '#00c8e0' : 'transparent',
                color: tab===v ? '#060608' : '#9aa0b4',
                border: `1px solid ${tab===v ? '#00c8e0' : '#252830'}`,
                padding:'7px 14px',borderRadius:'7px',cursor:'pointer',fontSize:'13px',fontWeight:tab===v?700:400
              }}>{label}</button>
            ))}
            <Link href="/" style={{background:'transparent',border:'1px solid #252830',color:'#5a6080',padding:'7px 14px',borderRadius:'7px',fontSize:'13px'}}>View Site</Link>
            <button onClick={logout} style={{background:'transparent',border:'1px solid #252830',color:'#5a6080',padding:'7px 14px',borderRadius:'7px',cursor:'pointer',fontSize:'13px'}}>Logout</button>
          </div>
        </div>
      </div>

      <div style={{maxWidth:'1000px',margin:'0 auto',padding:'24px 20px'}}>

        {/* Stats */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'12px',marginBottom:'24px'}}>
          {[
            ['Total Listings', listings.length, '#00c8e0'],
            ['Active', listings.length, '#40c870'],
            ['Est. Value', 'KES ' + listings.reduce((s,l)=>s+(l.price||0),0).toLocaleString(), '#c9a050'],
          ].map(([label,val,color]) => (
            <div key={label} style={{background:'#16181e',border:'1px solid #252830',borderRadius:'12px',padding:'16px 20px'}}>
              <div style={{color:'#5a6080',fontSize:'11px',marginBottom:'4px'}}>{label}</div>
              <div style={{color,fontWeight:700,fontSize:'22px'}}>{val}</div>
            </div>
          ))}
        </div>

        {/* Listings Tab */}
        {tab === 'listings' && (
          <div>
            {listings.length === 0 ? (
              <div style={{textAlign:'center',padding:'60px',color:'#5a6080'}}>
                <div style={{fontSize:'40px',marginBottom:'12px'}}>📱</div>
                <div>No listings yet.</div>
                <button onClick={() => setTab('add')} style={{marginTop:'12px',background:'#00c8e0',color:'#060608',border:'none',padding:'10px 20px',borderRadius:'8px',cursor:'pointer',fontWeight:600}}>Add Your First Listing</button>
              </div>
            ) : (
              <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
                {listings.map(l => (
                  <div key={l.id} style={{background:'#16181e',border:'1px solid #252830',borderRadius:'12px',padding:'16px',display:'flex',gap:'16px',alignItems:'center'}}>
                    <img
                      src={l.image_url || 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=80'}
                      alt={l.model}
                      style={{width:'72px',height:'72px',borderRadius:'8px',objectFit:'cover',flexShrink:0}}
                      onError={e => { e.target.src = 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=80' }}
                    />
                    <div style={{flex:1}}>
                      <div style={{color:'#f0f2f8',fontWeight:600,fontSize:'15px'}}>{l.model}</div>
                      <div style={{color:'#9aa0b4',fontSize:'12px',marginTop:'2px'}}>{l.storage} · {l.condition} · {l.category}</div>
                      <div style={{color:'#00c8e0',fontWeight:700,fontSize:'16px',marginTop:'4px'}}>KES {(l.price||0).toLocaleString()}</div>
                    </div>
                    <div style={{display:'flex',flexDirection:'column',gap:'8px',alignItems:'flex-end'}}>
                      <span style={{
                        background: l.availability==='local' ? '#103020' : '#101830',
                        color: l.availability==='local' ? '#40c870' : '#00c8e0',
                        fontSize:'11px',padding:'3px 10px',borderRadius:'12px'
                      }}>
                        {l.availability==='local' ? '📍 Local' : '✈️ Import'}
                      </span>
                      <button onClick={() => removeListing(l.id)} style={{background:'transparent',border:'1px solid #e0505030',color:'#e05050',padding:'4px 12px',borderRadius:'6px',cursor:'pointer',fontSize:'12px'}}>
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Add Listing Tab */}
        {tab === 'add' && (
          <div style={{maxWidth:'640px'}}>
            <h2 style={{color:'#f0f2f8',fontSize:'20px',fontWeight:700,marginBottom:'20px'}}>Add New Listing</h2>
            {saved && (
              <div style={{background:'#103020',border:'1px solid #40c870',color:'#40c870',padding:'12px 16px',borderRadius:'8px',marginBottom:'16px',fontSize:'13px'}}>
                ✓ Listing published successfully!
              </div>
            )}
            <div style={{background:'#16181e',border:'1px solid #252830',borderRadius:'14px',padding:'24px'}}>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0 16px'}}>
                <Field label="Model Name *" fkey="model" />
                <Field label="Category" fkey="category" opts={['iPhone','Samsung','PC']} />
                <Field label="Storage / Specs" fkey="storage" />
                <Field label="Color" fkey="color" />
                <Field label="Condition" fkey="condition" opts={['Brand New','New (Sealed)','Ex-UK Grade A','Ex-UK Grade B','Ex-US Like New','Refurbished']} />
                <Field label="Price (KES) *" fkey="price" type="number" />
                <Field label="Availability" fkey="availability" opts={['local','import']} />
                <Field label="Image URL (optional)" fkey="image_url" />
                <Field label="Phone Number" fkey="phone" />
                <Field label="WhatsApp (with country code)" fkey="whatsapp" />
              </div>
              <Field label="Description" fkey="description" type="textarea" />
              <button
                onClick={addListing}
                disabled={saving || !form.model || !form.price}
                style={{
                  background: (saving||!form.model||!form.price) ? '#009ab0' : '#00c8e0',
                  color:'#060608',border:'none',borderRadius:'8px',padding:'13px 28px',
                  fontWeight:700,fontSize:'15px',cursor:(saving||!form.model||!form.price)?'not-allowed':'pointer'
                }}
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
