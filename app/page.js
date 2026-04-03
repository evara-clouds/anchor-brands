'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

function AnchorLogo() {
  return (
    <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
      <svg width="36" height="36" viewBox="0 0 60 60" fill="none">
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
        <div style={{fontFamily:'Georgia,serif',fontSize:'17px',fontWeight:700,color:'#f0f2f8',letterSpacing:'3px',lineHeight:1}}>ANCHOR</div>
        <div style={{fontFamily:'Georgia,serif',fontSize:'10px',color:'#c9a050',letterSpacing:'4px',lineHeight:1.3}}>BRANDS</div>
      </div>
    </div>
  )
}

function ProductCard({ listing, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={() => onClick(listing)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? '#1a1d24' : '#12141a',
        border: `1px solid ${hovered ? '#00c8e060' : '#252830'}`,
        borderRadius: '12px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-4px)' : 'none',
      }}
    >
      <div style={{position:'relative',height:'200px',overflow:'hidden'}}>
        <img
          src={listing.image_url || 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=400'}
          alt={listing.model}
          style={{width:'100%',height:'100%',objectFit:'cover',transition:'transform 0.4s',transform:hovered?'scale(1.07)':'scale(1)'}}
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=400' }}
        />
        <div style={{position:'absolute',inset:0,background:'linear-gradient(to bottom,transparent 50%,#12141a)'}}/>
        <div style={{position:'absolute',top:'10px',left:'10px',display:'flex',gap:'5px'}}>
          {listing.availability === 'import' && (
            <span style={{background:'#00a0b4cc',color:'#fff',fontSize:'10px',fontWeight:700,padding:'2px 7px',borderRadius:'3px',letterSpacing:'1px'}}>IMPORT</span>
          )}
        </div>
        <div style={{position:'absolute',top:'10px',right:'10px',background:'#16181ecc',borderRadius:'6px',padding:'2px 8px'}}>
          <span style={{color:'#9aa0b4',fontSize:'11px'}}>{listing.category}</span>
        </div>
      </div>
      <div style={{padding:'14px'}}>
        <div style={{color:'#f0f2f8',fontWeight:600,fontSize:'15px',marginBottom:'4px'}}>{listing.model}</div>
        <div style={{color:'#9aa0b4',fontSize:'12px',marginBottom:'10px'}}>{listing.storage} · {listing.condition}</div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{color:'#00c8e0',fontWeight:700,fontSize:'18px'}}>KES {listing.price?.toLocaleString()}</div>
          <div style={{color:'#5a6080',fontSize:'11px'}}>{listing.availability === 'local' ? '📍 Kenya' : '✈️ Import'}</div>
        </div>
      </div>
    </div>
  )
}

function ProductModal({ listing, onClose }) {
  if (!listing) return null
  return (
    <div
      onClick={onClose}
      style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.88)',zIndex:1000,display:'flex',alignItems:'center',justifyContent:'center',padding:'16px'}}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{background:'#16181e',border:'1px solid #252830',borderRadius:'16px',maxWidth:'500px',width:'100%',maxHeight:'90vh',overflowY:'auto'}}
      >
        <div style={{position:'relative',height:'240px'}}>
          <img
            src={listing.image_url || 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=400'}
            alt={listing.model}
            style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'16px 16px 0 0'}}
          />
          <div style={{position:'absolute',inset:0,background:'linear-gradient(to bottom,transparent 40%,#16181e)',borderRadius:'16px 16px 0 0'}}/>
          <button
            onClick={onClose}
            style={{position:'absolute',top:'12px',right:'12px',background:'rgba(0,0,0,0.7)',border:'none',color:'#fff',width:'32px',height:'32px',borderRadius:'50%',cursor:'pointer',fontSize:'16px',lineHeight:'32px'}}
          >✕</button>
          <div style={{position:'absolute',bottom:'16px',left:'16px'}}>
            <div style={{color:'#f0f2f8',fontWeight:700,fontSize:'20px'}}>{listing.model}</div>
          </div>
        </div>
        <div style={{padding:'20px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px',marginBottom:'16px'}}>
            {[['Storage',listing.storage],['Color',listing.color],['Condition',listing.condition],['Source',listing.availability==='local'?'📍 In Kenya':'✈️ Direct Import']].map(([k,v])=>(
              <div key={k} style={{background:'#0f1014',borderRadius:'8px',padding:'10px 12px'}}>
                <div style={{color:'#5a6080',fontSize:'10px',marginBottom:'3px'}}>{k}</div>
                <div style={{color:'#f0f2f8',fontSize:'13px',fontWeight:500}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{color:'#00c8e0',fontWeight:700,fontSize:'24px',marginBottom:'12px'}}>KES {listing.price?.toLocaleString()}</div>
          <div style={{color:'#9aa0b4',fontSize:'13px',lineHeight:'1.7',marginBottom:'20px'}}>{listing.description}</div>
          <div style={{borderTop:'1px solid #252830',paddingTop:'16px'}}>
            <div style={{color:'#5a6080',fontSize:'11px',marginBottom:'4px'}}>SELLER</div>
            <div style={{color:'#f0f2f8',fontWeight:600,fontSize:'14px',marginBottom:'14px'}}>{listing.seller_name || 'Verified Seller'}</div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'10px'}}>
              {listing.whatsapp && (
                <a href={`https://wa.me/${listing.whatsapp}?text=Hi, I'm interested in your ${listing.model} (KES ${listing.price?.toLocaleString()})`} target="_blank" rel="noreferrer" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',background:'#128c3f',color:'#fff',padding:'13px',borderRadius:'8px',textDecoration:'none',fontWeight:600,fontSize:'14px'}}>💬 WhatsApp</a>
              )}
              {listing.phone && (
                <a href={`tel:${listing.phone}`} style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',background:'#00c8e0',color:'#060608',padding:'13px',borderRadius:'8px',textDecoration:'none',fontWeight:600,fontSize:'14px'}}>📞 Call</a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('All')
  const [availability, setAvailability] = useState('All')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetchListings()
  }, [])

  async function fetchListings() {
    setLoading(true)
    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .eq('is_available', true)
      .order('created_at', { ascending: false })
    
    if (data) {
      setListings(data)
    }
    setLoading(false)
  }

  const filtered = listings.filter(l => {
    const mc = category === 'All' || l.category === category
    const ma = availability === 'All' || l.availability === availability
    const ms = !search || l.model?.toLowerCase().includes(search.toLowerCase()) || l.category?.toLowerCase().includes(search.toLowerCase())
    return mc && ma && ms
  }).sort((a, b) => {
    if (sortBy === 'price-low') return (a.price || 0) - (b.price || 0)
    if (sortBy === 'price-high') return (b.price || 0) - (a.price || 0)
    return 0
  })

  return (
    <div style={{minHeight:'100vh',background:'#060608',color:'#f0f2f8',fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
      <div style={{background:'#0f1014',borderBottom:'1px solid #252830',position:'sticky',top:0,zIndex:100}}>
        <div style={{maxWidth:'1200px',margin:'0 auto',padding:'12px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',gap:'12px',flexWrap:'wrap'}}>
          <AnchorLogo />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search iPhone, Samsung, PC..." style={{flex:1,maxWidth:'400px',background:'#16181e',border:'1px solid #252830',borderRadius:'8px',padding:'9px 16px',color:'#f0f2f8',fontSize:'14px',outline:'none'}} />
          <Link href="/seller/login" style={{background:'transparent',border:'1px solid #c9a050',color:'#c9a050',padding:'8px 18px',borderRadius:'8px',textDecoration:'none',fontSize:'13px',fontWeight:600,whiteSpace:'nowrap'}}>Seller Login →</Link>
        </div>
      </div>

      <div style={{background:'linear-gradient(135deg,#0f1014 0%,#0a0c12 100%)',borderBottom:'1px solid #252830',padding:'50px 20px',textAlign:'center'}}>
        <div style={{color:'#00c8e0',fontSize:'11px',letterSpacing:'5px',fontWeight:700,marginBottom:'14px'}}>KENYA'S TRUSTED TECH MARKETPLACE</div>
        <h1 style={{fontSize:'clamp(28px,5vw,52px)',fontWeight:900,margin:'0 0 16px',lineHeight:1.15}}>Find Your Perfect <span style={{color:'#00c8e0'}}>Phone</span> or <span style={{color:'#c9a050'}}>PC</span></h1>
        <p style={{color:'#9aa0b4',fontSize:'15px',maxWidth:'480px',margin:'0 auto 28px',lineHeight:1.7}}>Samsung · iPhone · PCs — available locally in Kenya or direct import. Real sellers, real contacts, no middlemen.</p>
      </div>

      <div style={{maxWidth:'1200px',margin:'0 auto',padding:'20px 20px 0'}}>
        <div style={{display:'flex',gap:'10px',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
            {['All','iPhone','Samsung','PC'].map(c => (
              <button key={c} onClick={() => setCategory(c)} style={{background: category===c ? '#00c8e0' : '#16181e', color: category===c ? '#060608' : '#9aa0b4', border: `1px solid ${category===c ? '#00c8e0' : '#252830'}`, padding:'7px 18px',borderRadius:'20px',cursor:'pointer',fontSize:'13px',fontWeight:category===c?700:400}}>{c}</button>
            ))}
            <span style={{color:'#252830',padding:'0 4px',lineHeight:'34px'}}>|</span>
            {[['All','All Sources'],['local','📍 In Kenya'],['import','✈️ Import']].map(([v,label]) => (
              <button key={v} onClick={() => setAvailability(v)} style={{background: availability===v ? '#c9a05020' : '#16181e', color: availability===v ? '#c9a050' : '#9aa0b4', border: `1px solid ${availability===v ? '#c9a050' : '#252830'}`, padding:'7px 18px',borderRadius:'20px',cursor:'pointer',fontSize:'13px',fontWeight:availability===v?700:400}}>{label}</button>
            ))}
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{background:'#16181e',color:'#9aa0b4',border:'1px solid #252830',padding:'7px 12px',borderRadius:'8px',fontSize:'13px',cursor:'pointer',outline:'none'}}>
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
          </select>
        </div>
        <div style={{color:'#5a6080',fontSize:'12px',marginTop:'10px'}}>{filtered.length} listings</div>
      </div>

      <div style={{maxWidth:'1200px',margin:'0 auto',padding:'20px'}}>
        {loading ? (
          <div style={{textAlign:'center',padding:'60px',color:'#5a6080'}}>Loading listings...</div>
        ) : filtered.length === 0 ? (
          <div style={{textAlign:'center',padding:'60px',color:'#5a6080'}}><div style={{fontSize:'40px',marginBottom:'12px'}}>🔍</div><div>No listings match your search</div></div>
        ) : (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))',gap:'20px'}}>
            {filtered.map(l => <ProductCard key={l.id} listing={l} onClick={setSelected} />)}
          </div>
        )}
      </div>

      {selected && <ProductModal listing={selected} onClose={() => setSelected(null)} />}

      <div style={{background:'#0f1014',borderTop:'1px solid #252830',padding:'32px 20px',textAlign:'center',marginTop:'40px'}}>
        <AnchorLogo />
        <div style={{color:'#5a6080',fontSize:'12px',marginTop:'12px'}}>© 2025 Anchor Brands · Nairobi, Kenya · All prices in KES</div>
      </div>
    </div>
  )
}
