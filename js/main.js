const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ul=a=>'<ul class="tick">'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
const KES=n=>'KES '+Math.round(n).toLocaleString('en-KE');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ALL=[...SAVINGS,...LOANS],LISTS={SAVINGS,LOANS};

/* Links + logo */
$('#portal').href=$('#portal2').href=SITE.portal;$('#register').href=SITE.register;
const logo=$('#logo');logo.src=SITE.logo;logo.onerror=()=>logo.replaceWith(Object.assign(document.createElement('span'),{className:'fb',textContent:'Southern Star Sacco'}));
$$('[data-menu]').forEach(m=>m.innerHTML=LISTS[m.dataset.menu].map(p=>`<button data-id="${p.id}">${esc(p.name)}</button>`).join('')+`<a href="#${m.dataset.menu==='LOANS'?'loans':'savings'}">See all</a>`);
$('#legal').innerHTML=SITE.legal.map(([n,u])=>`<li><a href="${SITE.origin+u}/" target="_blank" rel="noopener">${n}</a></li>`).join('');

/* Who we are */
const WHO={Motto:'A Better Life…',Mission:SITE.mission,Vision:SITE.vision,Values:SITE.values};
const who=$('#who'),wb=$('#whoBody');
const showWho=k=>{$$('button',who).forEach(b=>{b.classList.toggle('on',b.textContent===k);b.setAttribute('aria-selected',b.textContent===k)});
 wb.innerHTML=`<h3>Our ${k.toLowerCase()}</h3>`+(Array.isArray(WHO[k])?`<ul>${WHO[k].map(v=>`<li>${esc(v)}</li>`).join('')}</ul>`:`<p>${esc(WHO[k])}</p>`)};
who.innerHTML=Object.keys(WHO).map(k=>`<button class="chip" role="tab">${k}</button>`).join('');
who.onclick=e=>e.target.matches('button')&&showWho(e.target.textContent);showWho('Motto');

/* Stats */
const ST=[[new Date().getFullYear()-1994,'years serving members'],[BRANCHES.length,'branch locations'],[SAVINGS.length,'savings accounts'],[LOANS.length+1,'loan products'],[INS.partners.length,'insurance partners']];
$('#stats').innerHTML=ST.map(([n,l])=>`<div><b data-n="${n}">${n}</b><span>${l}</span></div>`).join('');
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const n=+e.target.dataset.n,t0=performance.now();
 const f=t=>{const p=Math.min(1,(t-t0)/1500);e.target.textContent=Math.round(n*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(f)};calm?0:requestAnimationFrame(f)}),{threshold:.6});
$$('[data-n]').forEach(b=>{if(!calm)b.textContent=0;cio.observe(b)});

/* Product cards */
const card=p=>`<button class="pc tilt rv" data-id="${p.id}"><span class="star">✦</span><h3>${esc(p.name)}</h3><em>${esc(p.tag)}</em>${p.desc?`<p>${esc(p.desc)}</p>`:''}<span class="more">See details</span></button>`;
const drawSave=g=>{$$('#saveTabs .chip').forEach(b=>b.classList.toggle('on',b.dataset.g===g));$('#saveGrid').innerHTML=SAVINGS.filter(p=>p.g===g).map(card).join('');watch()};
$('#saveTabs').onclick=e=>e.target.dataset.g&&drawSave(e.target.dataset.g);
$('#loanGrid').innerHTML=LOANS.map(card).join('');

/* Insurance, digital, branches, downloads */
$('#covers').innerHTML=INS.covers.map(x=>`<li>${x}</li>`).join('');$('#sha').innerHTML=INS.sha.map(x=>`<li>${esc(x)}</li>`).join('');
$('#partners').innerHTML=INS.partners.map(x=>`<span>${x}</span>`).join('');
const DIG=[['M-Sacco app','Embark on your savings and investment journey with Southern Star Sacco. Our M-Sacco app has tailored solutions for your financial goals.',['More about the app','https://southernstar.co.ke/transact/']],
 ['Mobile banking','Bank on the go. Dial *346# to deposit, withdraw, apply for loans, check your balance and see a mini-statement. New here? Dial *346*24# to self-register.',['Dial *346*24# to self-register','tel:*346*24%23']],
 ['ATM transactions','Get your Visa-branded ATM card and use it at any Visa-branded ATM in the world. Withdraw cash, check your balance, get a mini-statement and pay for fuel, shopping, dining and hotels wherever Visa is accepted.','card'],
 ['Paybill 512700','Deposit straight from M-Pesa. Follow the steps below.'],
 ['Direct bank deposit','Deposit into our main bank account and forward the advice for immediate processing. Call 0705 825601 for details.',['Call 0705 825 601','tel:+254705825601']],
 ['Electronic funds transfer (EFT)','Process your EFT transfers to and from the Sacco with ease.'],
 ['POS agency: banking at your doorstep','Our agents come to you with a POS device, collect your deposit and issue a receipt on the spot, followed by an SMS to your registered mobile number.']];
$('#digGrid').innerHTML=DIG.map(([t,d,a])=>`<article class="pc tilt" style="cursor:default"><span class="star">✦</span><h3>${t}</h3><p>${d}</p>${a==='card'?'<button class="btn sm" data-atm>Apply for card</button>':a?`<a class="btn sm" href="${a[1]}"${a[1].startsWith('http')?' target="_blank" rel="noopener"':''}>${a[0]}</a>`:''}</article>`).join('');
const brGrid=$('#brGrid');
const drawB=q=>{brGrid.innerHTML=BRANCHES.filter(b=>b.join(' ').toLowerCase().includes(q)).map(([n,a,p,m])=>`<article class="br"><h3>${esc(n)}</h3><p>${esc(a)}</p><p><a href="tel:${p.replace(/\s/g,'')}">${esc(p)}</a><a href="${m}" target="_blank" rel="noopener">Get directions</a></p></article>`).join('')||'<p>No branch matches that search. Try a town such as Chuka or Meru.</p>'};
$('#bq').oninput=e=>drawB(e.target.value.trim().toLowerCase());drawB('');
$('#dlGrid').innerHTML=DOWNLOADS.map(([t,items])=>`<div class="panel dl"><h3>${t}</h3>${items.map(([n,h])=>`<a href="${D+h}" target="_blank" rel="noopener"><span>${n}</span><b>Download</b></a>`).join('')}</div>`).join('');

/* Paybill stepper */
let ps=0;const drawP=()=>{$('#paySteps').innerHTML=PAY.map((s,i)=>`<li data-n="${i+1}" class="${i<=ps?'on':''}">${s}</li>`).join('');$('#pfill').style.width=(ps+1)/PAY.length*100+'%'};
$('#pn').onclick=()=>{ps=Math.min(PAY.length-1,ps+1);drawP()};$('#pp').onclick=()=>{ps=Math.max(0,ps-1);drawP()};drawP();

/* Loan estimator (published limits only) */
const dep=$('#dep'),upd=()=>{const d=+dep.value;$('#depOut').textContent=KES(d);
 $('#estRes').innerHTML=[['Agricultural, business and development loans',4*d,'up to 4 times your deposits'],['Group loans',5*d,'up to 5 times your group savings'],['Self-guaranteed borrowing',.8*d,'up to 80% of your savings, at 12% p.a.'],['Jikwamue mobile loan',Math.min(.7*d,30000),'70% of Super Save deposits, max KES 30,000, one month']].map(([a,v,s])=>`<li><span>${a}<small>${s}</small></span><b>${KES(v)}</b></li>`).join('')};
dep.oninput=upd;upd();

/* Jikwamue demo phone */
const scr=$('#scr'),MENU=['Deposit','Withdrawal','Loans','Balance enquiry','Mini-statement'];
const idle=()=>scr.innerHTML='<small>Demo phone. Tap Call.</small><div class="dial">*346#</div><button data-call>Call</button>';
const menu=()=>scr.innerHTML=`<b>Southern Star M-Sacco</b><ol>${MENU.map((m,i)=>`<li><button data-m="${i}">${m}</button></li>`).join('')}</ol><small>Demo screen. Dial *346# on your phone for the real menu.</small>`;
scr.onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if('call' in b.dataset){scr.innerHTML='<div class="dial">Connecting…</div>';setTimeout(menu,calm?0:900)}
 else if('m' in b.dataset)scr.innerHTML=`<b>${MENU[b.dataset.m]}</b><p>This is a demo screen. To ${MENU[b.dataset.m].toLowerCase()} for real, dial *346# on your registered phone.</p><button data-back>Back to menu</button>`;
 else if('back' in b.dataset)menu()};
idle();

/* Dialogs + forms */
const dlg=$('#dlg'),dbody=$('#dbody');let uid=0;
const open=h=>{dbody.innerHTML=h;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
$('#dx').onclick=()=>dlg.close();dlg.addEventListener('click',e=>e.target===dlg&&dlg.close());
const field=([n,l,t='text',r=1])=>{const id='f'+(++uid),q=r?' required':'';
 const c=t==='area'?`<textarea id="${id}" name="${n}" rows="4"${q}></textarea>`:Array.isArray(t)?`<select id="${id}" name="${n}"${q}><option value="">Choose…</option>${t.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`:`<input id="${id}" name="${n}" type="${t}"${q}>`;
 return `<div class="f"><label for="${id}">${l}${r?' *':''}</label>${c}<p class="err" aria-live="polite"></p></div>`};
const form=(title,intro,fields,mail,sub,btn='Send enquiry')=>`<h2>${esc(title)}</h2>${intro?`<p>${intro}</p>`:''}<form class="fm" novalidate data-mail="${mail}" data-sub="${esc(sub)}">${fields.map(field).join('')}<button class="btn" type="submit">${btn}</button></form>`;
const FN=['fn','First name'],LN=['ln','Last name'],EM=['em','Email address','email'],PH=['ph','Phone number','tel'];
const showProduct=id=>{const p=ALL.find(x=>x.id===id);
 open(`<h2>${esc(p.name)}</h2><p><b>${esc(p.tag)}</b></p>${p.desc?`<p>${esc(p.desc)}</p>`:''}<div class="cols"><div><h3>${p.g==='loan'?'Features and requirements':'Features'}</h3>${ul(p.f)}</div>${p.r?`<div><h3>Requirements</h3>${ul(p.r)}</div>`:''}</div><div class="acts"><button class="btn" data-apply="${p.id}">Apply or enquire</button><a class="btn ghost-d" href="${SITE.origin+p.url}/" target="_blank" rel="noopener">View on southernstar.co.ke</a></div>`)};
$('#contactForm').innerHTML=form('Send us a message','',[FN,LN,EM,PH,['sub','Subject'],['msg','Message','area']],SITE.info,'Website enquiry','Send message');
document.addEventListener('click',e=>{const t=e.target.closest('[data-id],[data-apply],[data-join],[data-ins],[data-complain],[data-atm]');if(!t)return;const d=t.dataset;
 if(d.id)showProduct(d.id);
 else if(d.apply){const p=ALL.find(x=>x.id===d.apply);open(form('Apply: '+p.name,'Enter your details and we will follow up.',[FN,LN,EM,PH,...(p.g==='loan'?[['amt','Loan amount (KES)','number']]:[])],SITE.info,'Enquiry: '+p.name))}
 else if(d.join)open(d.join==='ind'?form('Join us today','Enter your details for inquiries.',[FN,LN,EM,PH],SITE.info,'Membership enquiry','Submit application'):form('Group membership','Enter your group details for inquiries.',[['gn','Group name'],EM,['ph','Phone or mobile','tel']],SITE.info,'Group membership enquiry','Submit application'));
 else if('ins' in d)open(form('Jenga Jamii Insurance Agency','Enter your details for inquiries.',[FN,LN,EM,PH,['cv','Insurance cover',INS.plans]],SITE.info,'Insurance enquiry','Submit your inquiry'));
 else if('atm' in d)open(form('Apply for an ATM card','Enter your details and we will follow up.',[FN,LN,EM,PH],SITE.info,'ATM card request'));
 else if('complain' in d)open(form('Write to us anonymously','Personal details are optional. If you have receipts, photos or screenshots, attach them in the email that opens next.',[['fn','First name','text',0],['ln','Last name','text',0],['em','Email address','email',0],['ph','Phone number','tel',0],['cd','Complaint description','area']],SITE.complaints,'Customer complaint','Send complaint'))});
document.addEventListener('submit',e=>{const f=e.target.closest('.fm');if(!f)return;e.preventDefault();let ok=true;const lines=[];
 $$('input,select,textarea',f).forEach(el=>{const v=el.value.trim(),m=el.parentNode.querySelector('.err');let r='';
  if(el.required&&!v)r='This field is required.';
  else if(v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))r='Enter a valid email, like name@example.com.';
  else if(v&&el.type==='tel'&&!/^(\+254|0)[17]\d{8}$/.test(v.replace(/[\s-]/g,'')))r='Enter a Kenyan number, like 0712 345 678.';
  else if(v&&el.type==='number'&&+v<=0)r='Enter an amount above zero.';
  m.textContent=r?'⚠ '+r:'';el.setAttribute('aria-invalid',!!r);if(r)ok=false;lines.push(el.labels[0].textContent.replace(' *','')+': '+v)});
 if(!ok){$('[aria-invalid=true]',f).focus();return}
 const href=`mailto:${f.dataset.mail}?subject=${encodeURIComponent(f.dataset.sub)}&body=${encodeURIComponent(lines.join('\n'))}`;
 f.innerHTML=`<div class="done" tabindex="-1" role="status"><h3>Your details are ready</h3><p>This website has no server, so your message is sent from your email app. Tap the button, then press send.</p><a class="btn" href="${href}">Open email to send</a></div>`;$('.done',f).focus()});

/* Navigation: theme, mobile menu, active section, progress, back to top, tilt, reveal */
const root=document.documentElement,tb=$('#tbtn');
const setTheme=t=>{root.dataset.theme=t;tb.setAttribute('aria-pressed',t==='dark');tb.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');localStorage.setItem('ss-theme',t)};
setTheme(localStorage.getItem('ss-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
tb.onclick=()=>setTheme(root.dataset.theme==='dark'?'light':'dark');
const nav=$('#nav'),mb=$('#mbtn');
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.addEventListener('click',e=>{if(e.target.closest('a,button')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#nav>ul>li>a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>sio.observe(s));
const tp=$('#top'),pg=$('#prog');
addEventListener('scroll',()=>{tp.classList.toggle('show',scrollY>800);pg.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
tp.onclick=()=>scrollTo({top:0});
const rio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),rio.unobserve(e.target))),{threshold:.1});
function watch(){$$('.rv:not(.in)').forEach(e=>rio.observe(e))}
let hot;document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.tilt');
 if(hot&&hot!==c){hot.style.setProperty('--rx','0deg');hot.style.setProperty('--ry','0deg')}hot=c;if(!c||calm)return;
 const r=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg');c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*10+'deg')});
drawSave('save');watch();

/* Three.js hero: the Southern Cross, floating in a starfield, with a slow gold orbit */
(function sky(){
 if(!window.THREE)return;const cv=$('#sky');
 const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(55,1,.1,200);
 C.position.z=9;R.setPixelRatio(Math.min(devicePixelRatio,2));
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'#fff');g.addColorStop(.18,'rgba(255,214,110,.95)');g.addColorStop(.5,'rgba(255,190,70,.25)');g.addColorStop(1,'rgba(255,190,70,0)');
 x.fillStyle=g;x.fillRect(0,0,128,128);x.strokeStyle='rgba(255,240,200,.9)';x.lineWidth=2;x.beginPath();x.moveTo(64,8);x.lineTo(64,120);x.moveTo(8,64);x.lineTo(120,64);x.stroke();
 const tex=new THREE.CanvasTexture(c),cross=new THREE.Group();S.add(cross);
 const P=[[.2,1.9,.3,1.7],[0,-1.9,.5,2],[-1.5,-.4,-.4,1.5],[1.6,.35,-.2,1.4],[.9,-.85,.2,.8]],sp=[];
 P.forEach(([px,py,pz,s])=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,blending:THREE.AdditiveBlending,depthWrite:false}));m.position.set(px,py,pz);m.scale.set(s,s,1);m.userData.s=s;cross.add(m);sp.push(m)});
 const L=new Float32Array([.2,1.9,.3,0,-1.9,.5,-1.5,-.4,-.4,1.6,.35,-.2]),lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(L,3));
 cross.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xf6b93b,transparent:true,opacity:.35})));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(3.4,.012,8,200),new THREE.MeshBasicMaterial({color:0xf6b93b,transparent:true,opacity:.4}));ring.rotation.x=1.2;cross.add(ring);
 const bg=n=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++){const r=25+Math.random()*50,t=Math.random()*6.283,p=Math.acos(2*Math.random()-1);a.set([r*Math.sin(p)*Math.cos(t),r*Math.sin(p)*Math.sin(t),r*Math.cos(p)],i*3)}return a};
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(bg(1800),3));
 const stars=new THREE.Points(sg,new THREE.PointsMaterial({size:.12,color:0xcfdcff,transparent:true,opacity:.85}));S.add(stars);
 let mx=0,my=0,vis=true;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 const rs=()=>{const w=cv.clientWidth,h=cv.clientHeight,wide=innerWidth>980;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();cross.position.set(wide?3.6:0,wide?.2:-2.4,0);cross.scale.setScalar(wide?1:.7)};
 rs();addEventListener('resize',rs);
 (function f(ms){if(vis){const t=calm?0:ms/1000;
  cross.rotation.y=Math.sin(t*.4)*.35+mx*.7;cross.rotation.x=my*.35;cross.position.y+=(((innerWidth>980?.2:-2.4)+Math.sin(t*.8)*.12)-cross.position.y)*.1;
  ring.rotation.z=t*.25;stars.rotation.y=t*.012+scrollY*.0003;stars.rotation.x=scrollY*.0002;
  sp.forEach((m,i)=>{const k=m.userData.s*(1+.1*Math.sin(t*2+i*1.7));m.scale.set(k,k,1)});
  C.position.z=9+Math.min(scrollY,900)*.004;R.render(S,C)}requestAnimationFrame(f)})(0);
})();
