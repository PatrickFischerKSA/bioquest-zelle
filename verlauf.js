const logKey=key+'.history.1'
let attempts=[]
try{attempts=JSON.parse(localStorage.getItem(logKey))||[]}catch{}
function newPlan(){
 return variants.map((options,k)=>{
 const previous=attempts.filter(t=>t.plan).map(t=>t.plan[k])
 const recent=previous.slice(-2).map(p=>p[0])
 const v=shuffle([0,1,2].filter(x=>!recent.includes(x)))[0]
 const used=previous.filter(p=>p[0]===v).map(p=>p[1])
 const choices=Array.from({length:16},(_,j)=>2*(j+2)).filter(n=>!used.includes(n))
 const n=choices.length?shuffle(choices)[0]:Math.max(...used)+2
 return [v,n]
 })
}
function assignPaper(){
 casesBio=buildPaper(exam?.plan)
 questions=casesBio.flatMap(c=>c[4])
}
function recordExam(){
 if(!exam?.finished||attempts.some(t=>t.id===exam.end))return
 const scores=casesBio.map((c,k)=>c[4].filter((_,j)=>rightAt(k*4+j)).length)
 attempts.push({id:exam.end,at:exam.submitted||exam.end-35*60000,plan:exam.plan,scores,points:scores.reduce((s,n)=>s+n,0)})
 try{localStorage.setItem(logKey,JSON.stringify(attempts))}catch{examLocal=false}
}
const grade=p=>Math.round(10+50*p/24)/10
const mark=p=>grade(p).toFixed(1).replace('.',',')
const signed=(v,d=0)=>(v>0?'+':'')+v.toFixed(d).replace('.',',')
const examDate=t=>new Date(t.at).toLocaleString('de-CH',{dateStyle:'short',timeStyle:'short'})
function progressBox(){
 if(!attempts.length)return ''
 const last=attempts.at(-1),best=Math.max(...attempts.map(t=>t.points))
 return `<section class=progressBox><div class=tag>Lernfortschritt · Versuch ${attempts.length}</div>
 <div class=gradeRow><div><small>Letzte Note</small><strong>${mark(last.points)}</strong></div><div><small>Bestnote</small><strong>${mark(best)}</strong></div><div><small>Punkte</small><strong>${last.points}/24</strong></div></div>
 ${attempts.length>1?`<label for=compareWith>Aktuellen Versuch vergleichen mit</label><select id=compareWith onchange="compareResults(this.value)">${attempts.slice(0,-1).map((t,i)=>`<option value="${i}">Nr. ${i+1} · ${examDate(t)} · Note ${mark(t.points)}</option>`).reverse().join('')}</select><div id=changes aria-live=polite>${comparison(attempts.length-2)}</div>`:'<p>Ab der zweiten Prüfung siehst du hier, wie sich deine Note und deine Punkte pro Thema verändern.</p>'}
 <details><summary>Alle Versuche anzeigen</summary><div class=scroll><table><tr><th>Nr.</th><th>Datum</th><th>Punkte</th><th>Note</th></tr>${attempts.map((t,i)=>`<tr><td>${i+1}</td><td>${examDate(t)}</td><td>${t.points}/24</td><td>${mark(t.points)}</td></tr>`).reverse().join('')}</table></div></details>
 <small>Note = 1 + 5 × Punkte / 24, auf eine Dezimalstelle gerundet. Ab 15 Punkten genügend. Unterschiedliche Fälle können unterschiedlich schwer sein.</small></section>`
}
function compareResults(i){$('#changes').innerHTML=comparison(Number(i))}
function comparison(i){
 const a=attempts[i],b=attempts.at(-1)
 return `<p><b>${signed(grade(b.points)-grade(a.points),1)} Notenpunkte · ${signed(b.points-a.points)} ${Math.abs(b.points-a.points)===1?'Punkt':'Punkte'}</b></p>
 <table class=delta><tr><th>Thema</th><th>Nr. ${i+1}</th><th>Jetzt</th><th>±</th></tr>${originalCases.map((c,j)=>{
 const d=b.scores[j]-a.scores[j]
 return `<tr><td>${c[0]}</td><td>${a.scores[j]}/4</td><td>${b.scores[j]}/4</td><td style="color:${d>0?'#07694a':d<0?'#9e4011':'#585d71'}"><b>${signed(d)}</b></td></tr>`
 }).join('')}</table>`
}
