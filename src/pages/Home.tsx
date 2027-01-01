import {Link} from 'react-router-dom'
import {Mark} from '../assets/Logo'
import {More,Row} from '../components/ui'
import {divisions,products} from '../data/content'
import {site} from '../config/site'
import {useMeta} from '../lib/useMeta'
export default function Home(){
 useMeta(site.tagline,'Software, intelligent systems and cybersecurity, built in Kenya for a connected world.')
 return <>
  <header className="wrap grid items-center gap-12 py-20 md:grid-cols-[3fr_2fr] md:py-32">
   <div><h1 className="text-6xl md:text-8xl">{site.tagline}</h1>
    <p className="mt-8 max-w-lg text-lg">AsvardONE develops software, intelligent systems and cybersecurity solutions for a connected world.</p>
    <div className="mt-8 flex flex-wrap gap-4"><Link className="btn" to="/products">Explore our work</Link><Link className="btn" to="/about">Discover AsvardONE</Link></div></div>
   <Mark className="mx-auto w-full max-w-xs"/></header>
  {divisions.map(d=><Row key={d.slug} title={d.name}><p>{d.intro}</p><More to={`/${d.slug}`}>See what we do in {d.name}</More></Row>)}
  <section className="my-16 bg-ink py-16 text-ivory"><div className="wrap grid gap-10 md:grid-cols-2">
   {products.map(p=><Link key={p.slug} to={`/products/${p.slug}`} className="border border-gold/60 p-8 transition hover:-translate-y-1 hover:border-gold"><h2 className="text-4xl">{p.name}</h2><p className="mt-4">{p.summary}</p><p className="mt-6 text-gold">{p.status}</p></Link>)}</div></section>
  <Row title="How we work"><p>Understand the problem first. Build the simplest design that solves it well. Treat security as part of engineering, not an extra added at the end.</p></Row>
  <Row title="From Kenya, for the world"><p>AsvardONE was born from Kenyan innovation. Our aim is to show what African technology engineering can do on a global stage.</p></Row>
  <Row title="Start a conversation"><p>Tell us what you are trying to build or protect.</p><More to="/contact">Contact AsvardONE</More></Row>
 </>}
