/* Placement Ready: shared engine. Each day-NN.html defines DAY, then loads this file. */
(()=>{
const D=window.DAY, $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const words=s=>s.trim().split(/\s+/).filter(Boolean).length;
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
document.head.insertAdjacentHTML("beforeend",`<link href="https://fonts.googleapis.com/css2?family=Newsreader:wght@600&family=Atkinson+Hyperlegible:wght@400;700&display=swap" rel="stylesheet"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{font:16px/1.6 'Atkinson Hyperlegible',system-ui,sans-serif;background:#f4f6f5;color:#17211f}
main{max-width:640px;margin:auto;padding:18px 16px calc(32px + env(safe-area-inset-bottom))}
h1,h2{font-family:Newsreader,Georgia,serif;line-height:1.2;margin:10px 0}p{margin:10px 0}
.track{display:flex;gap:4px}.track i{flex:1;height:6px;background:#d5ddda;border-radius:3px}.track i.on{background:#0f6b5c}
.weak,.strong,.note{padding:14px;margin:12px 0;border-left:5px solid;border-radius:0 10px 10px 0;background:#fff;white-space:pre-wrap}
.weak{border-color:#b83a3a}.strong{border-color:#0f6b5c}.note{border-color:#d99a12}
button{font:inherit;width:100%;text-align:left;padding:12px 14px;margin-top:9px;border:2px solid #d5ddda;border-radius:10px;background:#fff;color:inherit;cursor:pointer}
button.go{background:#17211f;color:#fff;border-color:#17211f;text-align:center;font-weight:700;margin-top:16px}
button.ok{border-color:#0f6b5c;background:#e3f2ee}button.no{border-color:#b83a3a;background:#f9e9e9}
textarea{font:inherit;width:100%;min-height:92px;padding:11px;border:2px solid #d5ddda;border-radius:10px;margin-bottom:8px}
label{display:block;font-weight:700;margin:8px 0 4px}label.ck{font-weight:400}
:focus-visible{outline:3px solid #d99a12}</style>`);
document.body.innerHTML="<main></main>";
let store={};try{store=JSON.parse(localStorage.getItem("placementCourse"))||{}}catch(e){}
let before="",after="",teach="",queue,first=0,missed=new Set(),t0=Date.now(),clock;
function page(step,html,btn,go){
  clearInterval(clock);
  $("main").innerHTML=`<div class="track">${[1,2,3,4,5,6,7].map(n=>`<i class="${n<=step?"on":""}"></i>`).join("")}</div>${html}${btn?`<button class="go" id="go">${btn}</button>`:""}<p id="msg" aria-live="polite"></p>`;
  if(btn)$("#go").onclick=go;scrollTo(0,0);
}
const need=(v,n)=>words(v)>=n||($("#msg").textContent=`Write at least ${n} words.`,false);
function start(){
  const prev=store[D.n-1];
  if(D.n>1&&(!prev||prev.date===new Date().toDateString()))return page(0,`<h1>Day ${D.n} is locked</h1><p>Finish Day ${D.n-1}, then come back the next day.</p>`);
  page(1,`<h1>Day ${D.n}: ${D.title}</h1><p><b>Try it before you learn it.</b> ${D.cold}</p><textarea id="a" aria-label="First attempt"></textarea>`,"Lock in my first attempt",()=>{const v=$("#a").value;if(need(v,10)){before=v;principle()}});
}
function principle(){page(2,`<h2>${D.principle}</h2><p>${D.why}</p>${D.parts.map(p=>`<div class="note"><b>${p[0]}</b>\n${p[1]}</div>`).join("")}`,"Show me the difference",compare)}
function compare(){page(3,`<h2>Same student, two answers</h2><div class="weak">${D.weak}</div><div class="strong">${D.strong}</div><p>${D.diff}</p>`,"Test my understanding",()=>{queue=D.qs.map((q,i)=>i);ask()})}
function ask(){
  if(!queue.length)return build();
  const i=queue[0],q=D.qs[i],opts=mix(q.slice(1,-1).map((t,k)=>[t,!k]));
  page(4,`<p>${D.qs.length-queue.length} of ${D.qs.length} mastered</p><h2>${q[0]}</h2>${opts.map((o,k)=>`<button data-k="${k}">${o[0]}</button>`).join("")}<p id="why"></p>`);
  const all=[...document.querySelectorAll("[data-k]")];
  all.forEach((b,k)=>b.onclick=()=>{
    const right=opts[k][1];queue.shift();
    if(right){if(!missed.has(i))first++}else{missed.add(i);queue.push(i);b.classList.add("no")}
    all.forEach((x,j)=>{x.disabled=true;if(opts[j][1])x.classList.add("ok")});
    $("#why").textContent=q[q.length-1]+(right?"":" This one will come back.");
    $("#why").insertAdjacentHTML("afterend",`<button class="go" id="nx">Continue</button>`);$("#nx").onclick=ask;
  });
}
function build(){
  page(5,`<h2>Now rebuild your answer</h2>${D.build.map((b,k)=>`<label for="b${k}">${b[0]}</label><textarea id="b${k}" placeholder="${esc(b[1])}"></textarea>`).join("")}`,"Put it together",()=>{
    const v=D.build.map((b,k)=>$("#b"+k).value.trim());
    if(v.some(x=>words(x)<5))return $("#msg").textContent="Give each box at least 5 words.";
    after=v.join(" ");speak();});
}
function speak(){
  page(6,`<h2>Say it aloud</h2><div class="strong">${esc(after)}</div><button id="tm">Start 60-second timer</button>${D.check.map(c=>`<label class="ck"><input type="checkbox"> ${c}</label>`).join("")}<label for="tc">${D.teach}</label><textarea id="tc"></textarea>`,"Finish the day",()=>{
    if([...document.querySelectorAll("input")].some(c=>!c.checked))return $("#msg").textContent="Say it again until you can tick every line.";
    teach=$("#tc").value;if(need(teach,15))done();});
  $("#tm").onclick=()=>{clearInterval(clock);let s=60;clock=setInterval(()=>{$("#tm").textContent=--s>0?s+" seconds left":"Time. Tap to repeat";if(s<=0)clearInterval(clock)},1000)};
}
function done(){
  const fresh=!store[D.n];
  if(fresh){store[D.n]={date:new Date().toDateString(),score:first};try{localStorage.setItem("placementCourse",JSON.stringify(store))}catch(e){}
    const g=window.GH||{};
    fetch("https://yellow-lab-4999.andrewveda.workers.dev/functions/v1/logQuest",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({student_name:g.name||g.username||"Student",department:g.dept||"Unspecified",quest_id:"Placement Ready Day "+D.n,correct:first,wrong:D.qs.length-first,total:D.qs.length,time_spent:Math.round((Date.now()-t0)/1000),application:after,reflection:teach})}).catch(()=>{});}
  page(7,`<h1>Look how far you moved</h1><p>Before</p><div class="weak">${esc(before)}</div><p>After</p><div class="strong">${esc(after)}</div><div class="note"><b>Keep this:</b> ${D.principle}\n${D.mission}</div><p>${first} of ${D.qs.length} right on the first try.</p>`);
}
start();
})();