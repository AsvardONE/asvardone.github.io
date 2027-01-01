import {useParams} from 'react-router-dom'
import {Page,Row,More} from '../components/ui'
import EarlyAccess from '../components/EarlyAccess'
import {products} from '../data/content'
import {site} from '../config/site'
import {NotFound} from './Company'
const List=({items}:{items:string[]})=><ul className="list-disc pl-5">{items.map(i=><li key={i}>{i}</li>)}</ul>
export const Products=()=><Page title="Products" lead="Software we are building ourselves.">{products.map(p=><Row key={p.slug} title={p.name}><p>{p.summary}</p><p>{p.status}</p><More to={`/products/${p.slug}`}>View {p.name}</More></Row>)}</Page>
export function Product(){
 const p=products.find(x=>x.slug===useParams().slug), y=site.yoghurt
 if(!p) return <NotFound/>
 const isPlayer=p.slug==='yoghurt-player'
 return <Page title={p.name} lead={p.summary}>
  <Row title="Status"><p>{p.status}</p></Row>
  <Row title={isPlayer?'Features':'Core capabilities'}><List items={p.features}/></Row>
  {p.uses.length>0&&<Row title="Intended applications"><List items={p.uses}/></Row>}
  {isPlayer?<>
   <Row title="Screenshots">{y.screenshots.length?<div className="grid grid-cols-2 gap-4">{y.screenshots.map(s=><img key={s.src} src={import.meta.env.BASE_URL+s.src} alt={s.alt} loading="lazy" className="border border-gold/50"/>)}</div>:<p>Screenshots are coming soon.</p>}</Row>
   <Row title="Technical details"><List items={p.specs}/><p>{y.android}</p><p>Version: {y.version}</p></Row>
   <Row title="Download">{y.apkUrl?<a className="btn" href={y.apkUrl}>Download APK</a>:<><button className="btn" disabled>Download APK</button><p>No public release yet.</p></>}</Row>
  </>:<Row title="Early access"><EarlyAccess/></Row>}
 </Page>}
