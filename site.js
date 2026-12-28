const evidence={
 shop:['store.jpg|Desktop storefront','store-mobile.jpg|Mobile storefront'],
 crm:['cloud.png|Agency dashboard','phone.png|Flutter mobile dashboard','calendar.png|Agency calendar'],
 offline:['0_dashboard.png|Classic Windows dashboard','1_properties.png|Property inventory','4_calendar.png|Offline appointment calendar'],
 auto:['auto0.png|Driving school dashboard','auto3.png|Lesson calendar','auto5.png|Payments and expenses'],
 baraka:['food.jpg|Search by dish and wilaya','food-list.png|Published meals and reservation controls'],
 hermes:['hermes.png|Local test of the Telegram handler using metadata from the podcast reel'],
 skills:['skills.png|Selected headings from the video automation skill'],
 instagram:['ig.png|Scraper configuration with no connected accounts'],
 forex:['fx.png|Pro Elite terminal in disconnected mode'],
 phone:['image41.jpg|Health index','image9.jpg|CPU benchmark','image19.jpg|Screen tests','image28.jpg|Camera report','image31.jpg|Sensor report','image45.jpg|Report history'],
 arp:['arp.png|ARP spoofing detector before capture, with demonstration addresses'],
 fast:['fast0.png|Menu editor','fast1.png|Checkout'],
 rent:['rent-ui.png|Interface mockup with sample rental and inspection records'],
 afrah:['afrah-ui.png|Interface mockup with sample bookings and payments']
}
const projects=[
 ['shop','Karam Elcheikh','Client','E-commerce & local SEO','A 151-product storefront for an artisan cheese shop in Constantine. Customers can browse cheeses, honey and prepared platters, then place an order from their phone.','The homepage pairs a location-specific title with a canonical URL and structured business data. A search for “fromagerie artisanale Constantine” returned the storefront first on 28 December 2026. This was a single search check. Rankings vary by location and date.'],
 ['crm','Hichem Casa CRM','Client','Desktop, mobile & Supabase','A desktop application for the agency office and a Flutter app for agents working away from their desks. Both use Supabase to share property listings, contacts and appointments.','The mobile app reads from local storage and queues changes during connection gaps. When connectivity returns, the sync engine sends pending updates and fetches changes from the agency.'],
 ['offline','Logiciel Immobilier','Client','Offline desktop CRM','A standalone edition for agencies that keep their records on one Windows computer. A local SQLite database stores agency records and includes a directory of Algeria’s 58 wilayas.','The application works entirely offline. Agents can manage inventory, schedule visits and review transactions without a Supabase account or an internet connection.'],
 ['auto','AutoPermis DZ','Client','Python / PyQt6 / SQLite','A driving school needs to know which learners have paid, who has a lesson today and which vehicles are available. AutoPermis DZ brings those records into one desktop application.','The calendar links scheduled lessons to the school’s daily workload. The finance view separates payments and expenses, while candidate records track exam progress. These captures use the built-in demonstration database.'],
 ['baraka','BarakaFood','Academic','PHP / MySQL','Restaurants publish surplus meals with a pickup location and a time window. Visitors can filter available offers by wilaya and reserve a listing.','The PHP backend checks availability and previous reservations before saving a booking in MySQL. It marks the listing as reserved, and the customer can review or cancel the booking from their account.'],
 ['video','AI Video Editing Pipeline','Personal','Python / FFmpeg / Whisper','The pipeline turns interviews into vertical clips. It ranks opening lines from the transcript alongside the dialogue that follows. A local language model can review these candidates, with a rule-based selector available offline.','This 23-second podcast edit pairs spoken dialogue with timed captions. Watch the finished vertical cut with its original sound mix.'],
 ['hermes','Hermes Agent Extensions','Personal','Python / Agent tooling','Modifications to the open-source Hermes Agent focus on browser connections, Windows text encoding and Telegram video handling.','The browser integration handles localized Windows output. For oversized Telegram videos, the agent can retain file metadata when the download cannot proceed. Regression tests cover browser connection and fallback behavior.'],
 ['skills','Custom Agent Skills','Personal','Workflow design','Two video workflows organize how an agent collects a brief, reviews a reference and prepares a montage.','Video Automation Blueprint pauses for script approval before collecting assets. Video Style Montage analyzes a reference, then uses the resulting style guidance for captions, framing and assembly.'],
 ['instagram','Instagram Smart Scraper','Personal','Python / CustomTkinter','A desktop tool for organizing public profile research. The interface combines search topics, follower ranges and profile filters in a single setup view.','The desktop interface separates the background workers from the activity log. The results table loads saved records from CSV and lets the operator export a copy. This capture uses an empty session.'],
 ['forex','Forex Trading Terminal','Personal','Python / MetaTrader 5','A desktop interface for a trading bot that brings market analysis, strategy controls and performance history into one workspace.','A separate controller links the interface to the trading system. This screenshot shows the disconnected interface, with no account or live order activity.'],
 ['phone','Android Phone Diagnostics','Academic','Kotlin / Android','A used-phone inspection app that combines automated hardware checks with guided tests for the screen, camera and sensors.','The Kotlin scoring module divides the weighted sum of completed tests by their combined weight. A skipped test therefore does not count as a zero. The report shows a health index out of 10 alongside individual readings.'],
 ['arp','ARP Guard','Academic','ARP spoofing detector','ARP Guard detects possible ARP spoofing on a local network. It raises an alert when an ARP reply claims the gateway’s IP address using a MAC address that differs from the trusted one.','The operator selects a network interface and enters the gateway’s IP and trusted MAC address. Pcap4J captures ARP replies on a background thread. The Java Swing event log shows the gateway IP, the trusted MAC and the conflicting MAC. The detector keeps the original trusted address for subsequent checks.'],
 ['fast','Fast Food Manager','Academic','Java Swing / SQLite','A point-of-sale application that links a restaurant’s menu to its checkout and order history.','At checkout, staff select dishes from the menu. SQLite stores each order separately from its line items so staff can review the individual dishes in an earlier sale.'],
 ['rent','AutoRent DZ','Client','Vehicle rental management','A rental agency design that ties contracts, vehicle inspections and deposits to a vehicle’s rental history.','A timestamped contract history lets staff identify the driver responsible for a car on a given date. Handover and return checks document fuel levels and damage before the deposit is released.'],
 ['afrah','Afrah DZ','Client','Venue management','An event venue management design focused on avoiding overlapping reservations.','Each booking reserves a time slot and links the contract to its deposit, remaining balance and equipment list. Staff can check what is still due before the event.'],
].map(([id,title,group,type,intro,detail])=>{
 const media=(evidence[id]||[]).map(entry=>{
  const [file,caption]=entry.split('|')
  return {src:'shots/'+file,caption}
 })
 return {id,title,group,type,intro,detail,media,image:media[0]?.src}
})
const page=document.body.dataset.page
const current=projects.find(p=>p.id===location.search.slice(1)) || projects[0]
const link=p=>'work.html?'+p.id
const groups=['Client','Academic','Personal']
const list=items=>'<div class="list">'+items.map(p=>`<a href="${link(p)}" data-id="${p.id}">${p.image?`<img loading="lazy" src="${p.image}" alt="">`:p.id==='video'?'<video muted playsinline aria-hidden="true" preload="metadata" src="shots/podcast.mp4#t=0.5"></video>':''}<span>${p.title}</span><small>${p.type}</small></a>`).join('')+'</div>'
const gallery=p=>p.id==='video'?`<section class="gallery"><figure class="reel"><video playsinline controls preload="metadata" aria-label="Podcast Reel 02" src="shots/podcast.mp4#t=0.1"></video><figcaption>Podcast Reel 02 / 23 seconds</figcaption></figure></section>`:p.media.length?`<section class="gallery ${p.id==='phone'?'phones':''}" aria-label="Project evidence">${p.media.map(({src,caption})=>`
 <figure class="${/store-mobile|phone.png/.test(src)?'portrait':''}"><a href="${src}" class="enlarge"><img src="${src}" alt="${p.title} — ${caption}"></a><figcaption>${caption}</figcaption></figure>`).join('')}</section>`:''
const architecture=`<section class="architecture"><h2>Editing pipeline architecture</h2>
<ol>
<li><strong>Source analysis</strong>Faster Whisper produces word timestamps. Speaker tracking and reference analysis guide the framing.</li>
<li><strong>Editorial planning</strong>The hook selector and editorial memory map spoken phrases to an opening, an answer and a close.</li>
<li><strong>Cut and composition</strong>An edit decision list coordinates camera moves, captions, supporting footage and sound in the render.</li>
<li><strong>Review and revision</strong>Frame sheets and audio checks flag issues for a limited revision pass. An editor reviews the story before delivery.</li>
</ol>
<h2>Keeping speech natural</h2><p>The editor can let dialogue start before the next shot or continue over a cut. When the source already has movement, the camera plan holds the frame. Supporting footage is reserved for details that benefit from an example.</p>
<h2>Reducing processing costs</h2><p>The pipeline saves word timings in a local JSON file. Revising a caption or changing the opening can reuse that transcript. The planner retrieves guidance for the current beat and genre, limiting how much context it needs. The revision runner defaults to one correction pass and allows a maximum of two.</p></section>`
const art='<a class="feature" href="work.html?shop"><picture><source media="(max-width: 540px)" srcset="shots/store-mobile.jpg"><img src="shots/store.jpg" alt="Karam Elcheikh storefront"></picture><span>Karam Elcheikh / E-commerce &amp; local SEO</span></a>'
const hero=`<section class="hero"><div><h1>Medjoudj<br><em>Khalil</em></h1><h2>Software Developer</h2><p>Building software since 2023, with a focus on system design, automation and cybersecurity.</p><small>Constantine, Algeria</small></div>${art}</section>`
const profile=`<h1>Profile</h1><p class="lead">Medjoudj Khalil is a software developer based in Constantine, Algeria. His work began with application development in 2023 and expanded into system design.</p>
<h2>Education</h2><p>Currently in the first year of a Master’s in Computer Security (M1 Sécurité Informatique), with a focus on cybersecurity.</p>
<section class="tech"><h2>Technologies</h2><dl>
<div><dt>Programming</dt><dd>Python, Java, Kotlin, JavaScript, PHP</dd></div>
<div><dt>Web development</dt><dd>HTML, CSS, JavaScript</dd></div>
<div><dt>Mobile and desktop</dt><dd>Android, Flutter, PyQt6, Java Swing</dd></div>
<div><dt>Database management</dt><dd>SQL, MySQL, SQLite, Supabase</dd></div>
<div><dt>Operating systems</dt><dd>Linux, Windows</dd></div>
<div><dt>Network testing and analysis</dt><dd>Nmap, Wireshark, Pcap4J</dd></div>
<div><dt>Browser testing</dt><dd>Playwright, Selenium</dd></div>
</dl></section>
<h2>Services</h2><p>Web development, custom software design, Python automation and AI workflow integration.</p>`
const contents={
 index:hero+'<div class="heading"><h2>Selected work</h2><a href="projects.html">All projects</a></div>'+list(['shop','offline','auto','video','crm','baraka'].map(id=>projects.find(p=>p.id===id))),
 projects:'<h1>Projects</h1>'+groups.map(g=>'<h2>'+g+' projects</h2>'+list(projects.filter(p=>p.group===g))).join(''),
 profile,
 work:`<article><div><a class="goBack" href="projects.html">Back to projects</a><h1>${current.title}</h1>${current.id==='arp'?'<h2 class="detector">ARP spoofing detector</h2>':''}<small>${current.group} project / ${current.id==='arp'?'Java, Swing and Pcap4J':current.type}</small><p>${current.intro}</p>${current.id==='shop'?'<a href="https://karamelchikh.com/" target="_blank" rel="noopener">Visit karamelchikh.com</a><h2>Local search ranking</h2>':''}<p>${current.detail}</p></div>${gallery(current)}</article>${current.id==='video'?architecture:''}<h2>More work</h2>${list(projects.filter(p=>p!==current).slice(0,2))}`
}
document.title=({index:'Software Developer',profile:'Profile',projects:'Projects',work:current.title})[page]+' | Medjoudj Khalil'
document.body.innerHTML=`<header><a class="brand" href="index.html">Medjoudj Khalil</a><nav><a href="projects.html">Projects</a><a href="profile.html">Profile</a><button aria-label="Toggle dark mode"><svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></svg></button></nav></header><main>${contents[page]}</main><footer><a href="index.html">Medjoudj Khalil</a>Constantine, Algeria</footer><div id="cursor"></div><aside hidden></aside>`
const button=document.querySelector('button')
function theme(dark){
 document.body.classList.toggle('dark',dark)
 button.setAttribute('aria-pressed',dark)
}
let saved
try{saved=localStorage.theme}catch{}
theme(saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches)
button.onclick=()=>{theme(!document.body.classList.contains('dark'));try{localStorage.theme=document.body.className||'light'}catch{}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches

if(!reduced && matchMedia('(hover:hover) and (pointer:fine)').matches){
 const cursor=document.querySelector('#cursor'),preview=document.querySelector('aside')
 document.addEventListener('mousemove',e=>{

  cursor.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'
  const row=e.target.closest('[data-id]')
  preview.hidden=!row || !row.querySelector('img')
  if(!preview.hidden && row.dataset.id!==preview.dataset.id){
   const p=projects.find(p=>p.id===row.dataset.id)
   preview.dataset.id=p.id
   preview.innerHTML=p.image?'<img alt="" src="'+p.image+'">':p.intro
  }
  preview.style.top=Math.max(8,Math.min(innerHeight-preview.offsetHeight-8,e.clientY-preview.offsetHeight/2))+'px'
 })
 document.documentElement.onmouseleave=()=>{preview.hidden=true;cursor.style.transform=''}
}
if(page==='work'){
 const back=document.querySelector('.goBack')
 const previous=document.referrer && new URL(document.referrer)
 if(previous && previous.href.startsWith(new URL('.',location.href).href)){
  back.textContent='Back'
  back.onclick=e=>{e.preventDefault();history.back()}
 }
 const viewer=document.createElement('dialog')
 viewer.setAttribute('aria-label','Screenshot viewer')
 viewer.innerHTML='<button type="button">Back</button><img alt="">'
 document.body.append(viewer)
 const photo=viewer.querySelector('img')
 function closePhoto(){
  if(history.state?.photo)history.back()
  else viewer.close()
 }
 viewer.querySelector('button').onclick=closePhoto
 viewer.oncancel=e=>{e.preventDefault();closePhoto()}
 viewer.onclick=e=>{if(e.target===viewer)closePhoto()}
 function syncPhoto(){
  const img=history.state?.photo && [...document.querySelectorAll('.enlarge img')].find(i=>i.src===history.state.photo)
  if(!img){viewer.close();return}
  photo.src=img.src
  photo.alt=img.alt
  viewer.showModal()
 }
 window.addEventListener('popstate',syncPhoto)
 document.querySelectorAll('.enlarge').forEach(a=>a.onclick=e=>{
  e.preventDefault()
  history.pushState({photo:a.href},'',location.href)
  syncPhoto()
 })
 syncPhoto()
}
