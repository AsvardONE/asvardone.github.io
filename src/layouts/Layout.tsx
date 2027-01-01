import {useEffect,useState} from 'react'
import {Link,NavLink,useLocation,useOutlet} from 'react-router-dom'
import {AnimatePresence,motion,MotionConfig} from 'framer-motion'
import {Mark} from '../assets/Logo'
import {site} from '../config/site'
const nav=[['/about','About'],['/software','Software'],['/ai','AI'],['/cybersecurity','Security'],['/products','Products'],['/insights','Insights'],['/contact','Contact']]
const Links=()=><>{nav.map(([to,l])=><NavLink key={to} to={to} className={({isActive})=>`border-b py-2 transition ${isActive?'border-gold':'border-transparent hover:border-gold/50'}`}>{l}</NavLink>)}</>
export default function Layout(){
 const {pathname}=useLocation(), outlet=useOutlet(), [open,setOpen]=useState(false)
 useEffect(()=>setOpen(false),[pathname])
 return <MotionConfig reducedMotion="user">
  <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
  <nav aria-label="Main" className="border-b border-gold/40"><div className="wrap flex items-center justify-between py-5">
   <Link to="/" className="flex items-center gap-3 font-display text-xl tracking-widest"><Mark/>{site.name}</Link>
   <div className="hidden gap-6 lg:flex"><Links/></div>
   <button className="lg:hidden" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button></div>
   <AnimatePresence>{open&&<motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="overflow-hidden lg:hidden"><div className="wrap flex flex-col pb-4"><Links/></div></motion.div>}</AnimatePresence>
  </nav>
  <AnimatePresence mode="wait"><motion.main id="main" key={pathname} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.25}}>{outlet}</motion.main></AnimatePresence>
  <footer className="mt-24 bg-ink text-ivory"><div className="wrap space-y-6 py-14">
   <p className="font-display text-3xl">{site.tagline}</p>
   <div className="flex flex-wrap gap-6"><Links/>{site.social.map(s=><a key={s.url} href={s.url}>{s.label}</a>)}</div>
   <p>© {new Date().getFullYear()} {site.name}. Founded in Kenya.</p></div></footer>
 </MotionConfig>}
