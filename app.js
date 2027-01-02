const $=s=>document.querySelector(s);
const el=(t,p={},...k)=>{const e=document.createElement(t);for(const[a,v]of Object.entries(p))a in e&&a!=='style'?e[a]=v:e.setAttribute(a,v);e.append(...k);return e};

// Hero: plain text, or [text, link, source name]
const QA=[
["What do you build?",["Search over company documents that ",["shows the page behind each answer","#groundwork","Groundwork"],". Agents that ",["stop and ask when they are unsure","#conductor","Conductor"],". And the shared platform that ",["keeps working when a provider goes down","#switchboard","Switchboard"],"."]],
["Do you work in Java?",["Yes. I turned ",["benefit rules from spreadsheets into Spring Boot code","#work","The work so far"],", and I connect factory systems to an ERP. Outside work I built ",["company financials you can trace to the filing","#finscope","FinScope"]," and ",["a risk score that explains itself","#riskledger","RiskLedger"],"."]],
["Can I read your code?",["Yes. Start with a tool that ",["grades AI tool servers from A to F","#report-card","MCP Report Card"],", or one that ",["checks add-ons before an agent runs them","#agentgate","AgentGate"],". Other teams have ",["reviewed and merged my changes","#open-source","Open source"]," too."]],
["How do you make decisions?",["I measure first. I tested ",["copying the stock trades of Congress","#capitolpulse","CapitolPulse"],", and a plain index fund did better. In a network study, ",["the best setting depended on the load","#overlay","Kubernetes network study"],", so one rule would have been wrong. In model training, ",["the time was lost in waiting","#tensorforge","Tensorforge"],", so that is what I fixed."]],
["Who have you built for?",["People with a job to do: ",["factory engineers, claims staff, benefits teams and faculty","#work","The work so far"],". I sit with them, learn the work, and leave them with a tool they can question."]]];
const qs=$('.qs'),ans=$('.ans');
function show(n){[...qs.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 const p=el('p'),src=el('ol',{className:'src'});let i=0;
 for(const s of QA[n][1]){if(typeof s==='string'){p.append(s);continue}
  const m=el('mark',{},s[0]);m.style.setProperty('--i',i++);p.append(el('a',{href:s[1]},m,el('sup',{},String(i))));src.append(el('li',{},el('a',{href:s[1]},s[2])))}
 ans.replaceChildren(p,src)}
QA.forEach((q,i)=>{const b=el('button',{type:'button'},q[0]);b.onclick=()=>show(i);qs.append(b)});show(0);

// Tooltips
const tip=$('#tip');
function tipFor(b,strong,text){b.setAttribute('aria-label',`${text}: ${strong}`);
 const on=()=>{tip.replaceChildren(el('b',{},strong),text);tip.hidden=false;const r=b.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';tip.style.top=(r.top-h-10<70?r.bottom+10:r.top-h-10)+'px'};
 b.onpointerenter=b.onfocus=on;b.onpointerleave=b.onblur=()=>tip.hidden=true}
// Keyboard focus scrolls the page, so keep that tooltip attached to its bar.
addEventListener('scroll',()=>{const a=document.activeElement;if(a?.onpointerenter)a.onfocus();else tip.hidden=true},{passive:true});

// Timeline, in years. End dates include the last month.
const Y0=2019,Y1=2027,pc=v=>(v-Y0)/(Y1-Y0)*100+'%',m=(y,n)=>y+n/12;
const spans=[["Bachelor's degree",m(2019,7),m(2023,4),2,"August 2019 to April 2023"],["Links and campaigns",m(2022,0),m(2023,2),1,"January 2022 to February 2023"],["Benefits rules",m(2022,3),m(2023,9),1,"April 2022 to September 2023"],["Web products",m(2023,1),m(2023,12),1,"February to December 2023"],["Master's degree",m(2024,0),m(2025,5),2,"January 2024 to May 2025"],["University exam platform",m(2024,7),m(2024,12),1,"August to December 2024"],["Healthcare claims",m(2025,0),m(2025,5),1,"January to May 2025"],["Electronics manufacturing",m(2025,6),m(2026,12),1,"July 2025 to December 2026"]];
const g=$('#gantt');
for(const[n,a,b,c,d]of spans){const bar=el('button',{type:'button',className:'c'+c,style:`left:${pc(a)};width:calc(${(b-a)/(Y1-Y0)*100}%)`});tipFor(bar,d,n);g.append(el('div',{className:'gr'},el('span',{},n),el('div',{className:'track',style:`--n:${Y1-Y0}`},bar)))}
const yrs=el('div',{className:'yrs'});for(let y=Y0;y<Y1;y++)yrs.append(el('span',{style:`left:${pc(y)}`},String(y)));g.append(el('div',{className:'gr'},el('span'),yrs));

// Network study: analysis/data_parse/finalized_bitrate.csv (RFS, RFS+) and confidence_bitrate.csv in accel-overlay-nw
const net=[[1,25.4,7.4,20.5,6.4],[2,6.2,1.4,2.5,2.2],[4,5.9,1.9,16.5,1.8],[8,8.8,1.1,17.4,2.2],[16,8.9,1.4,24.0,1.4]];
const plot=el('div',{className:'plot'}),ya=el('div',{className:'ya'}),xa=el('div',{className:'xa'});
[0,10,20,30].forEach(v=>ya.append(el('span',{style:`bottom:${v/30*100}%`},v+'%')));
for(const[n,a,ae,b,be]of net){const col=el('div',{className:'col'});[[a,ae,1,'Host only'],[b,be,2,'Host and containers']].forEach(([v,e,c,l])=>{const bar=el('button',{type:'button',className:'c'+c,style:`height:${v/30*100}%`});if((n===1&&c===1)||(n===16&&c===2))bar.append(el('b',{},Math.round(v)+'%'));tipFor(bar,`${v}% more, give or take ${e} points`,`${l}, ${n} stream${n>1?'s':''}`);col.append(bar)});plot.append(col);xa.append(el('span',{},String(n)))}
$('#net').className='net';$('#net').append(ya,plot,xa,el('p',{className:'note xl'},'Streams running at once'));
const row=(t,...c)=>el('tr',{},...c.map(x=>el(t,{},x)));
$('#net-table').append(el('table',{},el('thead',{},row('th','Streams','Host only','Host and containers')),el('tbody',{},...net.map(([n,a,ae,b,be])=>row('td',String(n),`+${a}% (±${ae})`,`+${b.toFixed(1)}% (±${be})`)))),el('p',{className:'note'},'Average of 20 runs. The ± is the 95% confidence interval, in percentage points.'));

// What the projects share. Edit this list when a project is added.
const areas={"Java and Spring Boot":["FinScope","RiskLedger"],"Measuring and testing":["CapitolPulse","Paper Bell","RiskLedger","Groundwork","Switchboard","Tensorforge","MCP Report Card","AgentGate","Network study","Congestion study"],"Language models in a product":["Conductor","AI phone agent","Groundwork","Switchboard","shelf-rag","CoverAI","Book recommender"],"Web applications":["FinScope","RiskLedger","CapitolPulse","Paper Bell","ClaudeHunt","AI phone agent","Conductor","MCP Report Card","AgentGate","CoverAI","Collaborative editor","Book recommender"],"Cloud and networks":["Groundwork","Switchboard","Network study","Reviews pipeline","Collaborative editor","Congestion study"],"Search and retrieval":["Conductor","Groundwork","shelf-rag","Book recommender"],"Agents and their tools":["Conductor","AI phone agent","MCP Report Card","AgentGate"],"Training and serving models":["Switchboard","Tensorforge","Game agents"]};
for(const[k,v]of Object.entries(areas)){const d=el('div',{className:'dots'});v.forEach(()=>d.append(el('i')));d.append(el('b',{},String(v.length)));$('#breadth').append(el('div',{className:'br'},el('strong',{},k),d,el('span',{},v.join(', '))))}

$('#copy').onclick=async e=>{const a='diyoraanjan+careers@gmail.com';try{await navigator.clipboard.writeText(a);e.target.textContent='Email address copied'}catch{e.target.textContent=a}};

// Hero web. Nodes come from build.py; this draws the threads, moves them, and lights one group at a time.
(()=>{const web=$('#web'),box=web.querySelector('.web-box'),cv=web.querySelector('canvas'),cx=cv.getContext('2d'),cap=web.querySelector('.web-cap'),pause=web.querySelector('.web-pause');
const nodes=[...web.querySelectorAll('.node')].map((b,i)=>({b,g:+b.dataset.g,main:i%4===0,fx:parseFloat(b.style.left)/100,fy:parseFloat(b.style.top)/100,x:0,y:0}));
const names=g=>nodes.filter(n=>n.g===g).map(n=>n.b.textContent.trim()).join(', ');
const rim=nodes.filter(n=>!n.main),mains=nodes.filter(n=>n.main);
let W=0,H=0,t=0,last=0,active=0,held=null,since=0,visible=true,raf=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const light=g=>{active=g;nodes.forEach(n=>n.b.classList.toggle('on',n.g===g));cap.textContent=nodes.find(n=>n.g===g).b.dataset.group};
function size(){const r=devicePixelRatio||1;W=box.clientWidth;H=box.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);draw()}
const hub=()=>({x:W/2,y:H*.485});
// A strand sags toward the middle, like a real web.
function strand(a,b,sag){const h=hub(),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;cx.beginPath();cx.moveTo(a.x,a.y);cx.quadraticCurveTo(mx+(h.x-mx)*sag,my+(h.y-my)*sag,b.x,b.y);cx.stroke()}
function draw(){cx.clearRect(0,0,W,H);const h=hub(),grow=playing?Math.min(1,t/1.1):1,out=p=>({x:h.x+(p.x-h.x)*grow,y:h.y+(p.y-h.y)*grow});
 nodes.forEach((n,i)=>{const s=(n.main?3:5)*(W<400?.3:Math.min(1,W/530));const dx=playing||t?Math.sin(t*.8+i*1.7)*s:0,dy=playing||t?Math.cos(t*.65+i*2.3)*s:0;n.x=n.fx*W+dx;n.y=n.fy*H+dy;n.b.style.transform=`translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px)`});
 cx.lineCap='round';cx.lineWidth=1;cx.strokeStyle='rgba(255,255,255,.34)';
 rim.forEach((n,i)=>strand(out(n),out(rim[(i+1)%rim.length]),.14));
 mains.forEach((n,i)=>strand(out(n),out(mains[(i+1)%mains.length]),.16));
 // A middle ring crosses the outer threads, halfway along each.
 const mid=rim.map(n=>{const m=mains[n.g];return{x:(n.x+m.x)/2,y:(n.y+m.y)/2}});mid.forEach((p,i)=>strand(out(p),out(mid[(i+1)%mid.length]),.1));
 for(const n of nodes){const on=n.g===active,a=n.main?h:mains[n.g];cx.strokeStyle=on?'#ffe37a':'rgba(255,255,255,.5)';cx.lineWidth=on?2.5:1.2;const p=out(a),q=out(n);cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}
 if(playing&&grow===1)for(const n of rim){const m=mains[n.g],on=n.g===active,k=(t*(on?.55:.22)+rim.indexOf(n)*.37)%1,[a,b,u]=k<.5?[h,m,k*2]:[m,n,k*2-1];cx.fillStyle=on?'#fff':'rgba(255,227,122,.75)';cx.beginPath();cx.arc(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,on?4:2.5,0,7);cx.fill()}}
function step(now){raf=0;if(!playing||!visible)return;const d=Math.min(.3,(now-last)/1000||0);last=now;t+=d;if(held===null){since+=d;if(since>3){since=0;light((active+1)%5)}}draw();raf=requestAnimationFrame(step)}
const run=()=>{if(!raf&&playing&&visible){last=performance.now();raf=requestAnimationFrame(step)}};
const label=()=>pause.textContent=playing?'Pause animation':'Play animation';
pause.onclick=()=>{playing=!playing;label();playing?run():draw()};
nodes.forEach(n=>{n.b.setAttribute('aria-label',`${n.b.textContent.trim()}. ${n.b.dataset.group}: ${names(n.g)}`);const on=()=>{held=n.g;light(n.g);if(!playing)draw()},off=()=>{held=null;since=0};n.b.onmouseenter=n.b.onfocus=n.b.onclick=on;n.b.onmouseleave=n.b.onblur=off});
new IntersectionObserver(e=>{visible=e[0].isIntersecting;run()}).observe(box);new ResizeObserver(size).observe(box);
light(0);label();size();run()})();
