const examKey=key+'.exam.1'
let casesBio,questions
let exam=null,examLocal=true
try{exam=JSON.parse(localStorage.getItem(examKey))}catch{examLocal=false}
function clearExam(){
 exam=null;attempts=[]
 try{localStorage.removeItem(examKey);localStorage.removeItem(logKey)}catch{}
}
function persistExam(){
 try{localStorage.setItem(examKey,JSON.stringify(exam))}catch{examLocal=false}
}
const escapeExam=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const answerText=a=>typeof a==='number'?String(a).replace('.',','):a.split('|')[0]
const numberFormat=v=>/^[-+]?(?:\d+[.,]?\d*|[.,]\d+)$/.test(v)
function correctExam(a,v){
 if(!v)return false
 if(typeof a==='string')return v===answerText(a)
 return numberFormat(v)&&Math.abs(Number(v.replace(',','.'))-a)<1e-8
}
const rightAt=i=>correctExam(questions[i][1],exam.answers[i])
assignPaper();recordExam()
function pendingExam(){
 const scores=casesBio.map((c,k)=>c[4].filter((_,j)=>rightAt(4*k+j)).length)
 return questions.map((_,i)=>i).filter(i=>!rightAt(i)&&!exam.trained.includes(i))
  .sort((a,b)=>scores[Math.floor(a/4)]-scores[Math.floor(b/4)])
}
const countCase=k=>exam.answers.slice(k*4,k*4+4).filter(Boolean).length
function examMenu(){
 if(exam&&!exam.finished)return showCase(exam.page)
 head(4)
 panel(`<div class="section tag">Mission Zelle · 35 Minuten</div><h2>Prüfungssimulation</h2><p>Sechs wechselnde Fälle mit je zwei Rechen- und zwei Auswahlaufgaben. Nach drei Versuchen kehren die Falltypen mit neuen Werten zurück.</p>
 <button class=btn onclick="startExam()">${exam?'Neue Prüfung starten':'Prüfung starten'} ${arrow}</button>
 ${exam?'<button class="btn alt" onclick="reportExam()">Letzte Auswertung · '+questions.filter((_,i)=>rightAt(i)).length+'/24 · '+pendingExam().length+' Übungen offen</button>':''}
 ${exam?'<small>Noten und Themenpunkte bleiben erhalten. Eine neue Prüfung ersetzt die bisherigen Einzelantworten und Übungen.</small>':''}
 ${progressBox()}<div class=examIntro><b>So läuft die Prüfung</b><ul><li>Eine Antwort pro Aufgabe, je 1 Punkt. Falsche und leere Antworten geben 0 Punkte.</li><li>Schweizer Notenskala von 1 bis 6. Die Note berechnet sich aus 1 + 5 × Punkte / 24. Ab 15 Punkten ist die Prüfung genügend.</li><li>Halte Papier und Taschenrechner bereit. Gib Zahlen ohne Einheit ein. Komma und Punkt sind erlaubt.</li><li>Du kannst zwischen den Fällen wechseln. Lösungen und Übungen erscheinen erst nach der Abgabe.</li><li>Die Uhr läuft auch beim Schliessen weiter. Nach 35 Minuten wird automatisch ausgewertet.</li></ul></div>
 <small>${examLocal?'Dein Verlauf bleibt in diesem Browser. Verwende einen Tab.':'Speicherung gesperrt. Lass diesen Tab geöffnet.'}</small>`)
}
function startExam(){
 if(exam&&pendingExam().length&&!confirm('Neue Prüfung starten? Die Noten und Themenpunkte bleiben erhalten. Die bisherigen Detailantworten und offenen Übungen werden ersetzt.'))return
 const plan=newPlan()
 exam={plan};assignPaper()
 exam={plan,end:Date.now()+35*60000,answers:Array(24).fill(''),page:0,trained:[],order:questions.map(q=>typeof q[1]==='string'?shuffle(q[1].split('|')):null)}
 persistExam();showCase(0)
}
function fields(i,q,a,order,value){
 return `<div class=prompt role=group aria-labelledby="label${i}"><b id="label${i}">${q}</b>${typeof a==='number'?`<input type=text inputmode=decimal maxlength=24 autocomplete=off aria-labelledby="label${i}" placeholder="Zahlenwert" value="${escapeExam(value)}">`:order.map((x,j)=>`<label><input type=radio name="q${i}" value="${j}" ${value===x?'checked':''}>${x}</label>`).join('')}</div>`
}
function ticking(){
 if(exam.finished)return false
 const time=Math.ceil((exam.end-Date.now())/1000)
 if(time<=0){finishExam(true);return false}
 $('.clock').textContent=Math.floor(time/60)+':'+String(time%60).padStart(2,'0')
 $('.clock').classList.toggle('warn',time<=300)
 return true
}
function showCase(k){
 head(4);document.body.classList.add('examMode')
 exam.page=k;persistExam()
 const c=casesBio[k]
 main.innerHTML=`<section class=panel><div class="row watch"><span class=clock role=timer></span><strong id=answered></strong><button class=back onclick="showCase(6)">Zur Abgabe</button></div><div class=jump>${casesBio.map((_,j)=>`<button aria-label="Fall ${j+1}" aria-current="${j===k}" onclick="showCase(${j})">${j+1}<small></small></button>`).join('')}</div>
 ${k===6?`<h2>Abgabe prüfen</h2><p id=missing></p>${casesBio.map((v,j)=>`<button class=answer onclick="showCase(${j})">${j+1}. ${v[1]} · ${countCase(j)}/4</button>`).join('')}<p>Mit der Abgabe beendest du die Prüfung. Leere Antworten zählen null Punkte.</p><button class=btn onclick="finishExam(false)">Jetzt endgültig abgeben ${arrow}</button>`:
 `<div class=tag>Fall ${k+1} von 6 · ${c[0]}</div><h2>${c[1]}</h2><div class=examIntro>${c[3]}${c[5]?'<div class=scroll><table>'+c[5].map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>':''}</div>
 ${c[4].map(([q,a],j)=>{const i=k*4+j;return fields(i,(i+1)+'. '+q,a,exam.order[i],exam.answers[i])}).join('')}
 <div class=row>${k?'<button class=back onclick="showCase('+(k-1)+')">← Zurück</button>':''}<button class=btn onclick="showCase(${k+1})">${k===5?'Zur Abgabe':'Nächster Fall'} ${arrow}</button></div>`}</section>`
 if(!ticking())return
 timer=setInterval(ticking,500)
 function update(){
 const invalid=exam.answers.flatMap((v,i)=>v&&typeof questions[i][1]==='number'&&!numberFormat(v)?[i+1]:[])
 const n=exam.answers.filter(Boolean).length
 document.querySelectorAll('.prompt input[type=text]').forEach(el=>{
 let hint=el.nextElementSibling
 if(!hint){hint=document.createElement('small');el.after(hint)}
 hint.textContent=el.value.trim()&&!numberFormat(el.value.trim())?'Nur Zahlen ohne Einheit eingeben.':''
 })
 $('#answered').textContent=n+'/24 ausgefüllt'
 document.querySelectorAll('.jump small').forEach((el,j)=>el.textContent=countCase(j)+'/4')
 if(k===6)$('#missing').textContent=n===24?'Alle Felder ausgefüllt. Du kannst jeden Fall noch einmal öffnen.':'Noch offen sind die Aufgaben '+exam.answers.flatMap((v,j)=>v?[]:[j+1]).join(', ')+'.'
 if(k===6&&invalid.length)$('#missing').textContent+=' Ungültiges Zahlenformat bei Aufgabe '+invalid.join(', ')+'.'
 }
 update()
 document.querySelectorAll('.prompt').forEach((box,j)=>{
 const i=4*k+j
 box.oninput=e=>{
 if(!ticking())return
 const input=e.target
 exam.answers[i]=input.type==='text'?input.value.trim():exam.order[i][+input.value]
 persistExam();update()
 }
 })
}
function finishExam(timeout){
 if(exam.finished)return
 exam.finished=true;exam.timeout=timeout||Date.now()>=exam.end;exam.submitted=Math.min(Date.now(),exam.end);persistExam();recordExam();reportExam()
}
function reportExam(){
 head(4)
 const topics=casesBio.map((c,k)=>({c,k,ids:c[4].map((_,j)=>k*4+j),score:c[4].filter((_,j)=>rightAt(4*k+j)).length})).sort((a,b)=>a.score-b.score)
 const points=topics.reduce((n,t)=>n+t.score,0),open=pendingExam(),blank=exam.answers.filter(x=>!x).length
 const strong=topics.filter(t=>t.score===4).map(t=>t.c[0])
 panel(`<div class="section tag">${exam.timeout?'Zeit abgelaufen':'Prüfung abgegeben'} · Auswertung</div><div class="gradeBadge">Note ${mark(points)} · ${points>=15?'Genügend':'Ungenügend'}</div><h2>${points} / 24 Punkte · ${Math.round(points/24*100)} %</h2>${meter(points,24)}
 <small>${points} richtig · ${24-points-blank} falsch · ${blank} unbeantwortet</small>
 <div class=examIntro>${strong.length?'<b>Alle Punkte in diesen Bereichen</b><br>'+strong.join(', ')+'.<br>':''}${blank?'Bei offenen Aufgaben ist dein Wissensstand noch unklar. Sie sind in der Übungsrunde enthalten. ':''}${open.length?'Beginne mit <b>'+casesBio[Math.floor(open[0]/4)][0]+'</b>. '+casesBio[Math.floor(open[0]/4)][2]:points===24?'Du hast alle sechs Fälle vollständig gelöst. Versuche als Nächstes die offenen Transferfälle.':'Du hast alle Lücken nachgeübt. Prüfe dein Wissen später noch einmal ohne Hilfe.'}</div>
 ${open.length?`<button class=btn onclick="practiceExam()">Gezielt üben · ${open.length} offen ${arrow}</button>`:'<button class=btn onclick="begin(3)">Offene Transferfälle lösen</button>'}
 <small>${exam.trained.length} von ${24-points} Folgeübungen gelöst. Dein Prüfungsergebnis bleibt unverändert.</small>
 ${progressBox()}<h3>Deine Ergebnisse nach Thema</h3>${topics.map(({c,k,ids,score})=>`<div class=report><div class=row><strong>${c[0]}</strong><b>${score}/4</b></div>${meter(score,4)}
 ${score<4?'<p>'+c[2]+'</p>':''}
 ${ids.some(i=>open.includes(i))?'<button class=back onclick="practiceExam('+k+')">Dieses Thema üben →</button>':''}
 <details><summary>Fall ${k+1} · Antworten und Erklärungen</summary><div class=examIntro>${c[3]}${c[5]?'<div class=scroll><table>'+c[5].map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>':''}</div>${ids.map(i=>{
 const [q,a,why]=questions[i]
 return `<div class=report><b>${i+1}. ${q}</b><div class="note ${rightAt(i)?'ok':'bad'}">${rightAt(i)?'✓ Richtig':exam.answers[i]?'Deine Antwort':'Nicht beantwortet'} ${escapeExam(exam.answers[i])}</div>${rightAt(i)?'':'<b>Lösung · '+answerText(a)+'</b>'}<p>${why}</p></div>`
 }).join('')}</details></div>`).join('')}<button class="btn alt" onclick="examMenu()">Zur Prüfungsübersicht</button>`)
}
function practiceExam(topic){
 head(4)
 const ids=pendingExam().filter(i=>topic===undefined||Math.floor(i/4)===topic)
 if(!ids.length){reportExam();return}
 const i=ids[0],c=casesBio[Math.floor(i/4)],[,,,q,a,why]=questions[i],order=typeof a==='string'?shuffle(a.split('|')):null
 panel(`<div class="section tag">Training · ${ids.length} offen</div><h2>${c[0]}</h2><p>Passend zu Aufgabe ${i+1}</p><details><summary>Deine Prüfungsantwort verstehen</summary><p>${questions[i][0]}</p><b>${exam.answers[i]?'Deine Antwort · '+escapeExam(exam.answers[i]):'Du hast diese Aufgabe ausgelassen.'}</b><p>${questions[i][2]}</p></details><form id=drill>${fields(i,q,a,order,'')}<button class=btn>Antwort prüfen</button></form><div id=reply role=status></div><button class=back onclick="reportExam()">Zur Auswertung</button>`)
 const form=$('#drill')
 form.onsubmit=e=>{
 e.preventDefault()
 const input=form.querySelector('input[type=text],input:checked'),v=order?order[input?.value]:input.value.trim()
 if(!v){$('#reply').textContent='Gib zuerst eine Antwort ein.';return}
 if(!correctExam(a,v)){
 $('#reply').innerHTML='<div class="note bad">Versuche es noch einmal. '+c[2]+'</div><details><summary>Lösungsweg zeigen</summary>'+why+'</details>';return
 }
 exam.trained.push(i);persistExam()
 form.querySelectorAll('input,button').forEach(el=>el.disabled=true)
 $('#reply').innerHTML='<div class="note ok"><b>Richtig!</b> '+why+'</div><button class=btn>'+(ids.length>1?'Weiterüben':'Runde abschliessen')+' →</button>'
 $('#reply button').onclick=()=>practiceExam(topic)
 $('#reply button').focus()
 }
}
if(exam&&!exam.finished)showCase(exam.page)
else if(location.hash==='#pruefung')examMenu()
window.addEventListener('hashchange',()=>{
 if(location.hash==='#pruefung'&&(!exam||exam.finished))examMenu()
})
