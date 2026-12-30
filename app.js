const $=s=>document.querySelector(s),main=$('main'),icons=[
'M5 2c0 10 14 10 14 20M19 2C19 12 5 12 5 22M6 6h12M6 18h12M9 9h6M9 15h6',
'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3zM9 2v17M15 5v17',
'M8 2h8M10 2v7L3 20q0 2 2 2h14q2 0 2-2L14 9V2M7 14h10',
'M3 16V4h15M6 8h15v13H6zM10 12h7M10 16h4',
'M13 2L4 14h7l-1 8 10-13h-8z',
'M4 12h16m-7-7 7 7-7 7']
const icon=i=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>',arrow=icon(5)
$('#brand').innerHTML=icon(0)+'BioQuest'
const key='bioquest.zelle.v1',counts=units.map(u=>u[3].length)
let done=counts.map(()=>0),save=true,timer,unit,step,deck,idx
try{let a=JSON.parse(localStorage.getItem(key));if(a?.length===8&&counts.every((n,i)=>Number.isInteger(a[i])&&a[i]>=0&&a[i]<=n))done=a}catch{save=false}
const total=()=>done.reduce((a,b)=>a+b,0),next=()=>counts.findIndex((n,i)=>i<7&&done[i]<n),meter=(a,b)=>'<div class=meter><i style="width:'+a/b*100+'%"></i></div>'
function head(tab){
 clearInterval(timer)
 document.body.classList.remove("examMode")
 $('nav').innerHTML=['Lernpfad','Labor','Lernkarten','Tests','Prüfung'].map((x,i)=>'<button class="'+(tab===i?'on':'')+'" onclick="'+['home()','lab()','cards()','testMenu()','examMenu()'][i]+'">'+(i>=3?'':icon(i+1))+x+'</button>').join('')
 $('#xp').innerHTML=icon(4)+total()*10+' XP'
 window.scrollTo(0,0)
}
function art(i,c){
 let k=0,r=()=>(Math.sin(++k*87.43)*43758.5453%1+1)%1,many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 const ball=(x,y,s,t=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+s+'" fill="url(#b'+i+t+')" />'
 let a=many(20,()=>ball(360*r(),150*r(),1+2*r()))
 if(i===0)a+=many(75,j=>ball((j>45?243+r()*80:71+r()*93),47+r()*82,3+r()*6,j%3===0?1:0))+'<path d="M174 75h54m-10-10 10 10-10 10" stroke="#7649df" fill="none" stroke-width="4" stroke-linecap="round"/>'
 if(i===1)a+=many(12,j=>{let x=100+j%4*67+r()*26,y=32+Math.floor(j/4)*32-r()*10;return '<path d="M'+x+' '+y+'l-54 18" stroke="#46c8de" stroke-width="4" stroke-linecap="round" opacity=".5"/>'+ball(x,y,r()*10+5,j%2)})
 if(i===2||i===5)a+='<g transform="rotate(-10 180 76)">'+many(22,j=>many(2,t=>{let x=j*18-8,y=52+t*62;return '<path d="M'+(x-3)+' '+y+'V83M'+(x+3)+' '+y+'V83" stroke="#eea673" stroke-width="4"/>'+ball(x,y,9)}))+'<rect x="174" y="25" width="32" height="112" rx="16" fill="#6446bd"/><rect x="221" y="25" width="32" height="112" rx="16" fill="#9271ef"/>'+many(4,j=>ball(213,14+j*31,6,1))+'</g>'
 if(i===5)a+='<path d="M100 24L76 78h20l-9 44 46-67h-22l14-31Z" fill="#ffcc36" stroke="#b86300" stroke-width="2"/>'
 if(i===3)a+='<path d="M90 30v98h180V30M180 30v98" fill="none" stroke="#296fb9" stroke-width="5"/><path fill="#459cfc66" d="M93 65h84v60H93zM183 39h84v86h-84z"/>'+many(18,j=>ball(193+r()*65,50+r()*67,5,1))+'<path d="M125 90h78m-12-12 12 12-12 12" stroke="white" fill="none" stroke-width="5"/>'
 if(i===4)a+='<path fill="#46b882" d="M110 128Q75 27 270 19Q249 154 110 128"/><path stroke="#146957" stroke-width="5" fill="none" d="M80 144L249 34M149 99l7-45M177 81l47 7"/>'
 if(i===6)a+='<path stroke="#7646cd" stroke-width="12" d="M145 20l40 62 37-62" fill="none"/>'+ball(184,89,44)+'<path d="M161 88l16 17 30-33" fill="none" stroke="white" stroke-width="9"/>'
 if(i===7)a+=many(18,j=>ball(180+58*Math.sin(j*.35),76+58*Math.cos(j*.35),9))+ball(180,76,49)+many(13,()=>ball(150+r()*60,44+r()*60,6,1))
 return '<div class=art style="--bg:#'+c+'20"><svg viewBox="0 0 360 144" aria-hidden="true"><defs>'+[c,['ac84ff','48d7d3','29acc2','7053dd','138c73','e65d73','e4940b','e74747'][i]].map((v,t)=>'<radialGradient id="b'+i+t+'" cx=".32" cy=".23" r=".8"><stop stop-color="white"/><stop offset=".5" stop-color="#'+v+'"/><stop offset="1" stop-color="#'+v+'"/><stop offset="1" stop-color="#333"/></radialGradient>').join('')+'</defs>'+a+'</svg><b>'+(i===7?'BONUS':'ETAPPE 0'+(i+1))+'</b></div>'
}
function home(){
 head(0)
 let n=next(),sum=total()-done[7]
 main.innerHTML=`<div class=hero><div class=tag>Zellbiologie</div><h1>Mission Zelle</h1><p>Wie kommt Zucker ins Blut? Warum welkt Salat? Entdecke in 7 Etappen, wie Stoffe durch Zellen wandern.</p><button class=btn onclick="${n<0?'score()':'start('+n+')'}">${n<0?'Erfolge ansehen':sum?'Weiterlernen':'Mission starten'} ${arrow}</button></div>
 <div class="row section"><h2>Dein Lernpfad</h2><div class="row small">${meter(sum,29)} ${sum} von 29 Schritten</div></div>
 <div class=grid>${units.map(([name,q,c,qs],i)=>`<button class="card ${n===i?'current':''}" onclick="start(${i})">${art(i,c)}<span class=info><strong>${name}</strong><span class=small>${q}</span><span class=row>${done[i]===qs.length?'✓ Wiederholen':done[i]?'Weiterlernen':i===n?'Jetzt starten':'Starten'} · ${done[i]}/${qs.length} ${arrow}</span></span></button>`).join('')}</div><div class="examLinks"><button class="btn alt" onclick="testMenu()">Repetitionstests</button><button class=btn onclick="examMenu()">Prüfungssimulation ${arrow}</button></div><footer class=small>${save?'Dein Fortschritt bleibt in diesem Browser gespeichert.':'Speicherung gesperrt – Fortschritt gilt nur bis zum Neuladen.'}</footer>`
}
const panel=s=>main.innerHTML='<div class=panel><button class=back onclick="home()">← Lernpfad</button>'+s+'</div>'
function start(i){unit=i;step=done[i]%counts[i];task()}
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function task(){
 head(0)
 let [title,intro,q,choices,hint,why,order]=units[unit][3][step],a=choices.split('|'),seq=0,len=counts[unit]
 panel(`<div class="section tag">${units[unit][0]} · Schritt ${step+1} / ${len}</div>${meter(step,len)}<h2>${title}</h2>${step===0?'<div style="margin-top:16px;border-radius:14px;overflow:hidden">'+art(unit,units[unit][2])+'</div>':''}<p>${intro}</p><h3>${q}</h3>${order?'<small>Klicke die Aussagen der Reihe nach an.</small>':''}<div id=opts></div><div id=reply role=status></div><button id=tip class=back>Hinweis anzeigen</button>`)
 $('#tip').onclick=()=>$('#reply').innerHTML='<div class="note bad">'+hint+'</div>'
 shuffle([...a]).forEach(x=>{
 let b=document.createElement('button');b.className='answer';b.textContent=x;$('#opts').append(b)
 b.onclick=()=>{
 if(x!==a[seq]){$('#reply').innerHTML='<div class="note bad"><b>Versuch es noch einmal.</b> '+hint+'</div>';$('#reply').scrollIntoView({block:'nearest'});return}
 b.disabled=true;b.classList.add('good');b.textContent=(order?(seq+1)+'. ':'✓ ')+x
 if(order&&++seq<a.length){$('#reply').textContent='Richtig! Was folgt als Nächstes?';return}
 let fresh=done[unit]<=step
 if(fresh){done[unit]=step+1;try{localStorage.setItem(key,JSON.stringify(done))}catch{save=false}}
 $('#xp').innerHTML=icon(4)+total()*10+' XP'
 document.querySelectorAll('.answer').forEach(el=>el.disabled=true);$('#tip').hidden=true
 $('#reply').innerHTML=`<div class="note ok"><b>Genau richtig! ${fresh?'+10 XP':''}</b><br>${why}</div><button class=btn id=go>${step+1===len?'Etappe abschliessen':'Weiter'} ${arrow}</button>`
 $('#go').onclick=()=>{if(++step<len)task();else finish()}
 $('#go').focus()
 }
 })
}
function finish(){
 head(0);let n=next()
 panel(`<div class=section>${art(unit,units[unit][2])}</div><h2>${units[unit][0]} geschafft!</h2><p>${n<0?'Alle 29 Schritte gelöst. Du hast die Mission gemeistert!':units[unit][3].at(-1)[5]}</p>${[0,1,3,4].includes(unit)?'<button class="btn alt" onclick="lab('+(unit>=3?1:0)+')">Im Labor ausprobieren</button>':''}<button class=btn onclick="${n<0?'score()':'start('+n+')'}">${n<0?'Meine Erfolge':'Weiter zu '+units[n][0]} ${arrow}</button><button class="btn alt" onclick="testMenu()">Repetitionstests</button>`)
}
function score(){
 head(-1);panel('<h2>'+total()*10+' von 320 XP</h2>'+meter(total(),32)+'<p>Jeder neue gelöste Schritt bringt 10 XP. Du kannst beliebig oft üben.</p>'+units.map(([name],i)=>'<button class=answer onclick="start('+i+')">'+(counts[i]===done[i]?'✓ ':'')+name+' · '+done[i]+'/'+counts[i]+'</button>').join('')+'<button class=back id=reset>Fortschritt löschen</button>')
 $('#reset').onclick=()=>{if(confirm('Wirklich alle Schritte, Prüfungen, Testergebnisse und XP in diesem Browser löschen?')){clearTests();clearExam();done.fill(0);try{localStorage.removeItem(key)}catch{}home()}}
}
function lab(mode=0){
 head(1)
 panel(`<h2>Dein Labor</h2><div class=row><button class="btn ${mode?'alt':''}" onclick="lab()">Diffusion</button><button class="btn ${mode?'':'alt'}" onclick="lab(1)">Osmose</button></div>
 <p>${mode?'Nur Wasser kann durch die Membran. Links sind 5 % Zucker. Verändere die rechte Seite. Wo steigt der Pegel bei gleichem Anfangsdruck?':'Links starten 120 Farbteilchen. Wie wirkt sich Wärme auf die Verteilung aus? Teste beide Temperaturen und vergleiche die rechte Hälfte nach 5 Sekunden.'}</p>
 <canvas width=620 height=254 aria-label="Teilchenmodell"></canvas>
 <label>${mode?'Zucker rechts':'Temperatur'} · <output></output><input type=range min=0 max=${mode?10:1} value=${mode?8:0}></label>
 <h3>Deine Prognose</h3><div id=predict>${(mode?['Links steigt der Pegel','Beide bleiben gleich','Rechts steigt der Pegel']:['Kalt geht es schneller','Beide sind gleich schnell','Warm geht es schneller']).map((v,i)=>'<button class=answer onclick="runLab('+mode+','+i+')">'+v+'</button>').join('')}</div><div id=result role=status></div><button class=back onclick="lab(${mode})">↻ Neu starten</button>`)
 $('input').oninput=()=>{clearInterval(timer);let v=+$('input').value;$('output').textContent=mode?v+' %':v?'warm':'kalt';$('#result').innerHTML='';$('#predict').hidden=false;draw(mode,v,0,particles())}
 $('input').oninput()
}
const particles=()=>Array.from({length:120},()=>[12+Math.random()*284,15+Math.random()*196])
function draw(m,v,f,pts){
 let g=$('canvas').getContext('2d')
 g.clearRect(0,0,620,254);g.font='bold 18px Arial';g.textAlign='center'
 for(let j=0;j<2;j++){
 let y=78+(j?-1:1)*(v-5)*10*f/100,x=j*310
 if(m){g.fillStyle='#1385af';g.fillRect(x,y,310,222-y);g.fillStyle='#ffa04d'
 for(let i=0;i<(j?v:5)*5;i++){g.beginPath();g.arc(x+20+i*87%274,y+10+(i*37%(200-y)),5,0,7);g.fill()}}
 g.fillStyle='white';g.fillText(m?(j?v:5)+' % zu Beginn':pts.filter(p=>+(p[0]>=310)===j).length+' Teilchen',x+155,244)
 }
 g.fillStyle='#c9ddea';for(let i=0;i<222;i+=12)g.fillRect(308,i,4,8)
 if(!m)for(let [x,y] of pts){g.fillStyle='#65ebd8';g.beginPath();g.arc(x,y,4,0,7);g.fill()}
}
function runLab(m,i){
 let v=+$('input').value,f=0,p=particles()
 $('#predict').hidden=true
 timer=setInterval(()=>{
 f++
 if(!m)for(let t of p)for(let k=0;k<2;k++){let z=k?212:610,a=t[k]-5+(Math.random()-.5)*(v?80:30);t[k]=5+Math.min(Math.abs(a),2*z-a)}
 draw(m,v,f,p)
 if(f===100){
 clearInterval(timer)
 $('#result').innerHTML='<div class="note ok"><b>'+(i===(m?Math.sign(v-5)+1:2)?'Prognose bestätigt!':'Schau genau hin.')+'</b> '+(m?(v===5?'Kein Nettostrom.':'Wasser strömt zunächst netto nach '+(v>5?'rechts':'links')+' zur konzentrierteren Lösung.')+' Die Pegel zeigen schematisch die Richtung, keine Messwerte.':'Nach 5 Sekunden sind rechts '+p.filter(t=>t[0]>=310).length+' Teilchen. Im warmen Modell sind die Zufallsschritte grösser. Einzelne Ergebnisse schwanken. Die gestrichelte Linie dient nur zum Zählen.')+'</div>'
 }
 },50)
}
function cards(){
 head(2);deck=shuffle(units.slice(0,6).flatMap(u=>u[3].map(q=>[q[2],(q[6]?q[3].split('|').join(' → '):q[3].split('|')[0])+'. '+q[5],q[1]])));idx=0;flash()
}
function flash(){
 let c=deck[idx]
 panel(`<h2>Lernkarten</h2>${c?`<div class=tag>Noch ${deck.length-idx} Karten</div><p>${c[2]}</p><button class=flash>${c[0]}<br><small>Antippen zum Aufdecken</small></button><div id=grade hidden><div class=row><button class="btn alt" onclick="deck.push(deck[idx++]);flash()">Nochmal üben</button><button class=btn onclick="idx++;flash()">Kann ich ✓</button></div></div>`:'<p>Alle 24 Karten geschafft!</p><button class=btn onclick="cards()">Neu mischen</button>'}
 <details><summary>Transportarten vergleichen</summary><div class=scroll><table><tr><th>Transport</th><th>Weg</th><th>Gefälle</th><th>Energie der Zelle</th></tr><tr><td>Einfach</td><td>Lipidschicht</td><td>mit</td><td>nein</td></tr><tr><td>Erleichtert</td><td>Kanal oder Carrier</td><td>mit</td><td>nein</td></tr><tr><td>Aktiv</td><td>Pumpe oder gekoppelter Carrier</td><td>gegen (für die Fracht)</td><td>direkt oder indirekt</td></tr></table></div><p>Die Lipidschicht lässt vor allem kleine, unpolare Stoffe durch. Transportproteine erkennen bestimmte Teilchen etwa an Grösse, Ladung oder Form.</p></details>`)
 if(c)$('.flash').onclick=()=>{$('.flash').textContent=c[1].replace('..','.');$('#grade').hidden=false}
}
home()
