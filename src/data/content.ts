export const divisions = [
 {slug:'software',name:'Software Engineering',intro:'We design and build dependable software, from a first mobile app to the systems an organisation runs on.',areas:[
  ['Application development','Products planned, built and maintained from idea to release.'],
  ['Web and mobile','Fast, accessible experiences for browsers and phones.'],
  ['Enterprise solutions','Software shaped around how a team actually works.'],
  ['Custom engineering','Purpose-built tools when off-the-shelf products fall short.'],
  ['Architecture and infrastructure','Foundations that stay maintainable as demand grows.']]},
 {slug:'ai',name:'Artificial Intelligence',intro:'We research and build intelligent systems that help people learn, find knowledge and get work done.',areas:[
  ['Research and development','Testing methods carefully before they reach a product.'],
  ['Agents and automation','Software that carries out multi-step tasks under clear limits.'],
  ['AI-powered applications','Useful intelligence inside everyday tools.'],
  ['Educational intelligence','Guided learning that supports understanding.'],
  ['Knowledge technologies','Finding, organising and checking information.']]},
 {slug:'cybersecurity',name:'Cybersecurity',intro:'We help find and fix weaknesses, and build security into systems from the start. All testing is done with written authorisation.',areas:[
  ['Security research','Studying how systems fail so they can be defended.'],
  ['Penetration testing','Authorised, scoped attacks that show real risk.'],
  ['Vulnerability assessments','A prioritised view of weaknesses and fixes.'],
  ['Security engineering','Secure design for applications and infrastructure.'],
  ['DevSecOps','Security checks built into the delivery pipeline.'],
  ['Threat detection and monitoring','Noticing suspicious activity early.']]},
]
export const products = [
 {slug:'yoghurt-player',name:'Yoghurt Player',status:'In development',summary:'A native Android music player for the audio already on your phone.',
  features:['Local music library','Background playback','Playlists and favourites','Listening history','Settings'],
  specs:['Kotlin and Jetpack Compose','Media3 / ExoPlayer','Room and DataStore'],uses:[] as string[]},
 {slug:'xexara-ai',name:'Xexara AI',status:'Currently under development',summary:'An AI-powered research and guided learning platform.',
  features:['Conversational assistance','Automatic web research','Guided learning','User accounts'],
  specs:[] as string[],uses:['Students exploring a subject','Independent learners','Research and fact finding']},
]
// Add {title, summary, url} entries as you publish.
export const insights: {title:string;summary:string;url:string}[] = []
