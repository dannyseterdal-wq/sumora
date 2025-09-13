'use client'

import { useEffect, useMemo, useState } from 'react'

type PackageDeal = {
  id: string; title: string; origin: string; destination: string;
  nights: number; price_total: number; image_url: string;
}
type Deal = {
  id: string; title: string; origin: string; destination: string;
  nights: number; price_total: number; price_old?: number; image_url: string; tab: string;
}

const hero: PackageDeal[] = [
  { id:'bcn', title:'Barcelona weekend', origin:'OSL', destination:'BCN', nights:3, price_total:2990, image_url:'/img/hero1.jpg' },
  { id:'lpa', title:'Gran Canaria – siste liten', origin:'OSL', destination:'LPA', nights:5, price_total:4990, image_url:'/img/hero2.jpg' },
  { id:'fco', title:'Roma – 5★ på rabatt', origin:'OSL', destination:'FCO', nights:3, price_total:5590, image_url:'/img/hero3.jpg' },
]

const deals: Deal[] = [
  { id:'d1', title:'OSL → Lisboa + 2 netter', origin:'OSL', destination:'LIS', nights:2, price_total:2390, price_old:3990, image_url:'/img/deal1.jpg', tab:'storby' },
  { id:'d2', title:'OSL → Nice + 3 netter', origin:'OSL', destination:'NCE', nights:3, price_total:2790, price_old:4490, image_url:'/img/deal2.jpg', tab:'strand' },
  { id:'d3', title:'OSL → Praha + 2 netter', origin:'OSL', destination:'PRG', nights:2, price_total:1990, price_old:3290, image_url:'/img/deal3.jpg', tab:'storby' },
  { id:'d4', title:'OSL → Dubai + 4 netter (5★)', origin:'OSL', destination:'DXB', nights:4, price_total:6290, price_old:9990, image_url:'/img/deal4.jpg', tab:'luksus' },
]

function nok(n:number){ return n.toLocaleString('no-NO', { style:'currency', currency:'NOK', maximumFractionDigits:0 }) }

export default function Page(){
  const [active, setActive] = useState(0)
  const [tab, setTab] = useState('alle')
  const [q, setQ] = useState('')
  const [origin, setOrigin] = useState('')
  const [budget, setBudget] = useState<string>('')

  useEffect(()=>{
    const id = setInterval(()=> setActive((p)=> (p+1)%hero.length), 5000)
    return ()=> clearInterval(id)
  },[])

  const filtered = useMemo(()=>{
    const qq = q.trim().toLowerCase()
    const b = budget ? parseInt(budget,10) : Infinity
    return deals.filter(d=>{
      const inTab = tab==='alle' ? true : d.tab===tab
      const inOrigin = origin ? d.origin.toLowerCase().includes(origin.toLowerCase()) : true
      const inQ = qq ? (d.title + ' ' + d.destination).toLowerCase().includes(qq) : true
      const inBudget = d.price_total <= b
      return inTab && inOrigin && inQ && inBudget
    })
  }, [tab, q, origin, budget])

  return (
    <div>
      <div className="container" style={{textAlign:'center'}}>
        <header>
          <img src="/logo.png" alt="Sumora" />
        </header>
        <p style={{fontSize:14,color:'var(--muted)',marginTop:-8, marginBottom:16}}>Finn restplasser. Spar penger. Reis mer.</p>

        <div className="card hero">
          {hero.map((h,i)=>(
            <div key={h.id} className={'hero-slide '+(i===active?'active':'')}>
              <img src={h.image_url} alt={h.title} />
              <div className="overlay"></div>
              <div className="caption">
                <div style={{opacity:.9,fontSize:12,marginBottom:4}}>{h.origin} → {h.destination} • {h.nights} netter</div>
                <h1 style={{margin:0,fontSize:'clamp(22px,4vw,38px)',fontWeight:800}}>{h.title}</h1>
                <div style={{marginTop:8}} className="badge">{nok(h.price_total)} totalt</div>
              </div>
            </div>
          ))}
        </div>

        <div className="controls">
          <div className="card searchbar">
            <input placeholder="Avreisested (OSL, BGO…)" value={origin} onChange={e=>setOrigin(e.target.value)} />
            <input placeholder="Destinasjon/tema (BCN, strand…)" value={q} onChange={e=>setQ(e.target.value)} />
            <input placeholder="Budsjett (NOK)" value={budget} onChange={e=>setBudget(e.target.value)} />
            <button className="btn" onClick={()=>{}}>Søk</button>
          </div>
          <div className="card" style={{padding:6}}>
            <div className="tabs">
              {['alle','helgetur','strand','storby','luksus'].map(t=>(
                <button key={t} onClick={()=>setTab(t)} className={t===tab?'active':''}>
                  {t[0].toUpperCase()+t.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid" style={{marginTop:14}}>
          {filtered.map(d=>(
            <div key={d.id} className="card deal">
              <img src={d.image_url} alt={d.title} />
              <div className="body">
                <h3 style={{margin:'2px 0 0', fontWeight:700}}>{d.title}</h3>
                <div style={{fontSize:12,color:'var(--muted)',marginTop:4}}>{d.origin} → {d.destination} • {d.nights} netter</div>
                <div style={{marginTop:6}} className="price">{nok(d.price_total)}</div>
                {d.price_old ? <div className="struck">{nok(d.price_old)}</div> : null}
                <a href="#" className="btn" style={{display:'inline-block',marginTop:8}}>Se tilbud</a>
              </div>
            </div>
          ))}
        </div>

        <p style={{textAlign:'center', fontSize:12, color:'var(--muted)', margin:'28px 0'}}>Priser oppdateres hos partner ved klikk. Restplasser forsvinner raskt.</p>
      </div>

      <footer>
        <div className="row">
          <div>© {new Date().getFullYear()} Sumora</div>
          <div style={{display:'flex', gap:12}}>
            <a href="#">Personvern</a>
            <a href="#">Vilkår</a>
            <a href="mailto:support@sumora.no">Kontakt</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
