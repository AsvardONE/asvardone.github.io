import {FormEvent,useState} from 'react'
const url=import.meta.env.VITE_SUPABASE_URL, key=import.meta.env.VITE_SUPABASE_ANON_KEY
export default function EarlyAccess(){
 const [state,set]=useState<'idle'|'busy'|'done'|'error'>('idle')
 if(!url||!key) return <p>Registration is not open yet.</p>
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault(); set('busy')
  const email=String(new FormData(e.currentTarget).get('email')).trim().toLowerCase()
  try{
   const r=await fetch(`${url}/rest/v1/early_access`,{method:'POST',headers:{apikey:key!,Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({email})})
   set(r.ok||r.status===409?'done':'error') // 409: already registered
  }catch{set('error')}
 }
 if(state==='done') return <p role="status">You’re on the list. We’ll email you when Xexara AI launches.</p>
 return <form onSubmit={submit} className="space-y-3">
  <label htmlFor="email" className="block">Email address, used only to tell you about the launch</label>
  <input id="email" name="email" type="email" required className="w-full border border-ink/40 bg-white/50 px-4 py-3"/>
  <button className="btn" disabled={state==='busy'}>{state==='busy'?'Joining…':'Join early access'}</button>
  {state==='error'&&<p role="alert">Registration failed. Check your connection and try again.</p>}
 </form>}
