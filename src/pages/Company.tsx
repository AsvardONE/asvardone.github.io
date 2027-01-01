import {Page,Row,More} from '../components/ui'
import {divisions,insights} from '../data/content'
import {site} from '../config/site'
export const About=()=><Page title="About AsvardONE" lead="A technology company founded in Kenya with a global outlook.">
 <Row title="Purpose"><p>We develop software, intelligent systems and cybersecurity solutions that demonstrate African engineering capability.</p></Row>
 <Row title="Principles"><p>Technical excellence: do the fundamentals properly.</p><p>Credibility: claim only what we can show.</p><p>Innovation: research, test, then ship.</p></Row></Page>
export const Division=({slug}:{slug:string})=>{const d=divisions.find(x=>x.slug===slug)!
 return <Page title={d.name} lead={d.intro}>{d.areas.map(([t,x])=><Row key={t} title={t}><p>{x}</p></Row>)}<Row title="Have a project?"><More to="/contact">Talk to us about it</More></Row></Page>}
export const Insights=()=><Page title="Insights and research" lead="Notes from our work in software, AI and security.">
 {insights.length?insights.map(i=><Row key={i.url} title={i.title}><p>{i.summary}</p><a className="underline" href={i.url}>Read {i.title}</a></Row>)
 :<Row title="Nothing published yet"><p>Our first articles are still to come. Meanwhile, see our areas of work.</p><More to="/ai">Explore our AI work</More></Row>}</Page>
export const Contact=()=><Page title="Contact" lead="Tell us what you are trying to build or protect.">
 <Row title="Email">{site.email?<a className="btn" href={`mailto:${site.email}?subject=Project enquiry`}>Email {site.email}</a>:<p>Our contact address will be published soon.</p>}</Row>
 {site.social.length>0&&<Row title="Elsewhere">{site.social.map(s=><p key={s.url}><a className="underline" href={s.url}>{s.label}</a></p>)}</Row>}</Page>
export const NotFound=()=><Page title="Page not found" lead="This address does not match a page."><Row title="Go back"><More to="/">Return home</More></Row></Page>
