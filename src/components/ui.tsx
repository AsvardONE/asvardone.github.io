import {ReactNode} from 'react'
import {motion} from 'framer-motion'
import {Link} from 'react-router-dom'
import {useMeta} from '../lib/useMeta'
export const Page=({title,lead,meta,children}:{title:string;lead:string;meta?:string;children:ReactNode})=>{
 useMeta(meta??title,lead)
 return <><header className="wrap py-20 md:py-28"><h1 className="max-w-3xl text-5xl md:text-7xl">{title}</h1><p className="mt-6 max-w-xl text-lg">{lead}</p></header>{children}</>}
export const Row=({title,children}:{title:string;children:ReactNode})=>
 <motion.section className="wrap" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:.6}}>
  <div className="row"><h2 className="text-3xl">{title}</h2><div className="max-w-xl space-y-4">{children}</div></div></motion.section>
export const More=({to,children}:{to:string;children:ReactNode})=>
 <Link to={to} className="font-medium text-deep underline underline-offset-4 hover:text-ink">{children}</Link>
