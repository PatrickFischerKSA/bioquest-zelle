const tests=[
['Grundwissen','Begriffe sicher unterscheiden',[
['In zwei gleich grossen Kammern ist die Konzentration gleich. Die Trennwand ist durchlässig. Was kennzeichnet das dynamische Gleichgewicht?','Gleich grosse Teilchenströme in beide Richtungen|Alle Teilchen ruhen|Nur die kleinsten Teilchen bewegen sich','Wärmebewegung bleibt bestehen. Die Teilchenströme gleichen sich im Mittel aus.'],
['Welches Molekül passiert die Lipiddoppelschicht am leichtesten direkt?','Kohlenstoffdioxid|Glucose|Ein grosses Protein','CO₂ ist klein und unpolar. Es kann sich im Fettkern lösen.'],
['Wie heisst ein Protein, das einen Stoff bindet und ihn durch einen Formwechsel auf die andere Seite bringt?','Carrier|Phospholipid|Aquaporin','Ein Carrier ändert seine Form. Aquaporine bilden Wasserkanäle.'],
['Eine Membran lässt nur Wasser passieren. Wie heisst der Nettostrom von Wasser aufgrund unterschiedlicher Zuckerkonzentrationen bei gleichem Druck?','Osmose|Plasmolyse|Aktiver Transport','Osmose beschreibt den Wassertransport. Plasmolyse ist eine mögliche Folge in Pflanzenzellen.'],
['Welche Struktur hält bei einer prallen Pflanzenzelle dem Innendruck stand?','Zellwand|Zellkern|Vakuole','Die feste Zellwand begrenzt die Ausdehnung der Zelle.'],
['Was liefert einer primär aktiven Natrium-Kalium-Pumpe unmittelbar Energie?','Die Spaltung von ATP|Die Diffusion von Glucose|Die Bindung von Wasser','Die Pumpe koppelt den Transport an die ATP-Spaltung.']]],
['Anwendung','Neue Situationen erklären',[
['Ein Stück Gurke verliert in konzentriertem Zuckerwasser Masse. Zucker passiert die Membran im Versuchszeitraum kaum. Was ist der erste Schritt?','Wasser verlässt die Zellen.|Zucker wird aktiv herausgepumpt.|Die Zellwand zieht sich zusammen.','Die konzentrierte Aussenlösung entzieht den Zellen osmotisch Wasser. Der Turgor sinkt.'],
['Du beobachtest eine plasmolysierte, intakte Zelle nach dem Wechsel in reines Wasser. Was erwartest du?','Die Vakuole wächst und der Zellinhalt legt sich wieder an die Wand.|Die Vakuole schrumpft weiter.|Die Zellwand löst sich ab.','Wasser tritt ein. Die Umkehr der Plasmolyse heisst Deplasmolyse.'],
['Ein Kanal öffnet sich. Ionen wandern mit ihrem elektrochemischen Gefälle durch ihn. Welche Aussage gilt für den Durchtritt?','Er erfolgt passiv und kann selektiv sein.|Jedes beteiligte Protein macht ihn aktiv.|Die Ionen müssen sich im Fettkern lösen.','Der Kanal ist ein selektiver Weg. Das Gefälle treibt den Durchtritt an.'],
['Ein Darmmodell enthält weiterhin ATP, aber kein Natrium im Darmlumen. Was geschieht mit der Glucoseaufnahme über SGLT1?','Sie fällt aus.|Sie verdoppelt sich.|ATP ersetzt das Natrium direkt.','SGLT1 braucht Natrium als Transportpartner. Die ATP-Pumpe kann fehlendes Natrium im Lumen nicht ersetzen.'],
['Im Blut und in der Darmzelle liegt gleich viel Glucose pro Volumen vor. Nur GLUT2 ist offen. Was gilt zunächst?','Kein Nettotransport über GLUT2|Aktive Abgabe ins Blut|GLUT2 wandelt sich in eine Pumpe um','GLUT2 erleichtert die Diffusion. Ohne Konzentrationsunterschied gleichen sich die Ströme aus.'],
['Ein Wassertropfen mit Farbstoff verteilt sich in einem warmen Glas schneller. Gleichzeitig wurde nur dieses Glas gerührt. Was lässt sich schliessen?','Der Temperatureffekt ist nicht isoliert messbar.|Allein Wärme erklärt den Unterschied.|Rühren verändert die Verteilung nie.','Rühren erzeugt Strömung. Vergleiche beide Temperaturen bei gleichen Bedingungen ohne Rühren.']]],
['Datenanalyse','Rechnen, Modelle prüfen und Schlüsse ziehen',[
['Links befinden sich 90 Teilchen in 3 ml, rechts 50 in 1 ml. Die Membran lässt den Stoff passieren. Wohin fliesst er netto?','Nach links|Nach rechts|In keine Richtung','Links sind es 30 Teilchen pro ml, rechts 50. Entscheidend ist die Konzentration.'],
['Pro Sekunde wechseln 15 % der 200 linken und 10 % der 100 rechten Teilchen die Seite. Wie viele Teilchen befinden sich nach einer Sekunde rechts?',120,'30 kommen an, 10 gehen zurück. Rechts sind dann 100 + 30 − 10 = 120.'],
['Ein Molekül benötigt für 2 µm im Mittel 4 ms. Die typische Diffusionszeit ist proportional zum Quadrat der Strecke. Wie viele Millisekunden erwartest du bei 6 µm?',36,'Die Strecke verdreifacht sich. Die Zeit steigt um den Faktor 3² auf 36 ms.'],
['Für eine Membran gilt im Modell Rate ∝ Fläche × Konzentrationsdifferenz / Dicke. Die Fläche verdoppelt sich, die Differenz halbiert sich und die Dicke verdreifacht sich. Die alte Rate war 90 Teilchen pro Sekunde. Wie gross ist die neue Rate in Teilchen pro Sekunde?',30,'90 × 2 × 0,5 / 3 = 30. Die ersten beiden Änderungen gleichen sich aus.'],
['Bei Konzentrationsdifferenzen von 1, 2, 4 und 8 Einheiten misst du Raten von 9, 17, 28 und 30. Welche Schlussfolgerung ist am besten begründet?','Eine begrenzte Transportkapazität ist plausibel.|Der Transport verbraucht sicher ATP.|Die Rate ist überall proportional zur Differenz.','Die Abflachung passt zu einer Sättigung. Die Messreihe allein sagt nichts über die Energiequelle aus.'],
['Ein Pflanzenstück gewinnt bei 0,2 mol/l Zucker 6 % Masse und verliert bei 0,5 mol/l 3 %. Schätze durch lineare Interpolation die Konzentration in mol/l ohne Massenänderung.',0.4,'6 von 9 Prozentpunkten entsprechen zwei Dritteln des Intervalls. 0,2 + ⅔ × 0,3 = 0,4 mol/l. Das ist eine Schätzung.']]],
['Komplexer Transfer','Vier offene Fälle mit Musterlösungen und Selbstbewertung',[
['Die trügerische Balance',
'Eine tierische Modellzelle enthält 300 mmol/l nicht durchlässige Teilchen. Im grossen Aussenbad liegen 200 mmol/l nicht durchlässige Teilchen und 100 mmol/l Harnstoff vor. Wasser passiert die Membran schnell, Harnstoff langsamer. Alle Stoffe sind ungeladen. Druckunterschiede sind vernachlässigbar, die Zelle bleibt intakt.',
'Erkläre den Wasserstrom unmittelbar nach dem Eintauchen und im weiteren Verlauf. Berechne das spätere Volumen als Vielfaches des Anfangsvolumens. Beurteile die Behauptung „Gleiche Gesamtteilchenkonzentration garantiert ein konstantes Volumen“.',
['Anfangszustand mit Zahlen begründet','Zu Beginn stehen innen und aussen je 300 mmol/l gegenüber. Im idealisierten Modell gibt es im ersten Moment keinen Nettowasserstrom.'],
['Zeitverlauf über die Durchlässigkeit erklärt','Harnstoff diffundiert hinein. Dadurch steigt die innere Teilchenkonzentration zunächst an und Wasser folgt. Langfristig ist Harnstoff auf beiden Seiten gleich konzentriert und trägt keinen bleibenden Unterschied bei.'],
['Volumen berechnet und Behauptung beurteilt','Innen müssen die eingeschlossenen Teilchen auf 200 mmol/l verdünnt werden. 300 × V₀ = 200 × V ergibt V = 1,5 V₀. Die anfängliche Gleichheit genügt also nicht. Entscheidend ist, welche Teilchen die Membran passieren können.']],
['Zwei Wege durch eine Membran',
'Für einen ungeladenen Stoff misst du bei konstantem Druck und konstanter Temperatur die folgenden Nettoraten. Ein Hemmstoff blockiert gezielt alle Carrier für diesen Stoff. Die Lipidschicht bleibt unverändert. Die beiden Transportwege wirken unabhängig.',
'Trenne die beiden Beiträge rechnerisch. Beschreibe ein Modell, das beide Reihen erklärt. Kannst du bereits entscheiden, ob der Carrier ATP benötigt? Entwirf einen Vergleich, der direkt ATP-abhängigen Transport erkennen könnte.',
['Carrieranteil durch Differenz ermittelt','Ohne Hemmstoff minus mit Hemmstoff ergibt 8, 12, 16 und 18 Einheiten.'],
['Beide Kurven mechanistisch gedeutet','Der Reststrom 2, 4, 8, 16 ist proportional zum Gefälle und passt zur einfachen Diffusion. Der Carrieranteil flacht ab, weil immer mehr Bindungsplätze besetzt sind. Deshalb muss der Gesamtstrom kein Plateau erreichen.'],
['Grenze der Daten erkannt und Kontrolle vorgeschlagen','Sättigung allein belegt keinen ATP-Verbrauch. Vergleiche identische Modellmembranen mit gleich orientiertem Carrier bei gleichem Gefälle mit und ohne ATP auf der passenden Seite, ohne weitere Energiequellen. Ein nur mit ATP möglicher Nettotransport gegen das Gefälle und gleichzeitig messbare ATP-Spaltung wären starke Belege. Eine Membran ohne Carrier kontrolliert den Hintergrund.'],
[['Differenz','1','2','4','8'],['Ohne Hemmstoff','10','16','24','34'],['Mit Hemmstoff','2','4','8','16']]],
['Die rätselhafte Darmzelle',
'Im Darmmodell enthält das Lumen 2 mmol/l Glucose, die Zelle 8 und die Blutseite 4. Natrium strömt anfangs mit starkem elektrochemischem Gefälle in die Zelle. Nun wird ausschliesslich die Natrium-Kalium-Pumpe ausgeschaltet. Die Konzentrationen in Lumen und Blut bleiben konstant. Die Zelle verbraucht keine Glucose.',
'Begründe die Glucoseflüsse an beiden Membranen vor dem Eingriff. Vergleiche die ersten Sekunden mit dem Zeitpunkt, an dem das Natriumgefälle weitgehend abgebaut ist. Beurteile, ob GLUT2 dann zwingend seine Richtung wechselt. Wie könntest du eine direkte SGLT1-Blockade unterscheiden?',
['Beide Wege mit den Konzentrationen verknüpft','SGLT1 nimmt Glucose von 2 auf 8 mmol/l gegen ihr Gefälle auf. Das Natriumgefälle treibt ihn an. GLUT2 vermittelt die erleichterte Diffusion von 8 auf 4 mmol/l zur Blutseite.'],
['Zeitverlauf und Richtung differenziert','Nach dem Abschalten bleibt zunächst ein Natriumgefälle erhalten. Mit seinem Abbau lässt die gekoppelte Aufnahme nach. GLUT2 gibt weiter Glucose ab, solange innen mehr als 4 mmol/l vorliegen. Bei 4 verschwindet der Nettostrom. Erst unter 4 kehrt er sich um. Der Pumpenausfall allein beweist keine Umkehr.'],
['Messbare Unterscheidung entwickelt','Miss unmittelbar und wiederholt den Natriumanstieg in der Zelle und die Aufnahme markierter Glucose aus dem Lumen. Bei direkter SGLT1-Blockade fällt diese Aufnahme sofort aus, obwohl das Natriumgefälle anfangs intakt ist. Bei Pumpenblockade sinkt sie mit dem Gefälle. Eine unbehandelte Vergleichsgruppe sichert den Vergleich ab.']],
['Die Kartoffelstudie',
'Eine Klasse legt gleich grosse Kartoffelstücke für 30 Minuten in Zuckerlösungen. Je Konzentration verwendet sie nur ein Stück. Das Stück bei 0,4 mol/l wurde vor dem Wiegen als einziges nicht abgetupft. Die Klasse schliesst, bei 0,4 mol/l sei der Zellsaft exakt gleich konzentriert wie die Aussenlösung.',
'Schätze den Nulldurchgang aus den zwei benachbarten Messpunkten mit Vorzeichenwechsel. Erkläre die Richtung des möglichen Messfehlers und seine Auswirkung auf die Schätzung. Entwirf einen Folgeversuch und erkläre, warum konstante Masse die Aussage über den Zellsaft nicht beweist.',
['Nulldurchgang nachvollziehbar geschätzt','Zwischen 0,3 und 0,4 mol/l fällt die Änderung von +3 auf −1 %. Der lineare Nulldurchgang liegt bei 0,3 + ¾ × 0,1 = 0,375 mol/l.'],
['Fehler samt Richtung erklärt','Anhaftende Lösung erhöht die gemessene Endmasse. Der wahre Verlust bei 0,4 mol/l könnte grösser sein. Dann läge der lineare Nulldurchgang weiter links, also bei geringerer Konzentration.'],
['Versuch verbessert und Aussage eingeschränkt','Mehrere gleich grosse Stücke derselben Knolle zufällig auf fein abgestufte Konzentrationen verteilen. Temperatur, Dauer, Lösungsvolumen und Abtupfen vereinheitlichen. Mittelwerte und Streuung vergleichen. Konstante Masse nach 30 Minuten belegt kein Gleichgewicht. Selbst im Gleichgewicht kann Turgor einen Konzentrationsunterschied ausgleichen.'],
[['Zucker (mol/l)','0,2','0,3','0,4','0,5'],['Masse (%)','+7','+3','−1','−6']]]]]]
const testKey=key+'.tests'
let best=[],level,queue,pos,marks,missed,full
try{const data=JSON.parse(localStorage.getItem(testKey));if(Array.isArray(data))best=data}catch{}
function clearTests(){best=[];try{localStorage.removeItem(testKey)}catch{}}
function testMenu(){
 head(3)
 panel(`<h2>Repetitionstests</h2><p>Wähle dein Niveau. Nach jeder Antwort bekommst du eine Erklärung. Am Ende kannst du gezielt knifflige Aufgaben wiederholen.</p>${tests.map(([name,desc,qs],i)=>`<button class="answer testitem" onclick="begin(${i})"><span class=tag>Niveau ${i+1} · ${qs.length} Aufgaben</span><strong>${name} →</strong>${desc}<small>${i===3?'Selbstbewertung':'Automatische Auswertung'}${Number.isInteger(best[i])?' · Bestwert '+best[i]+'/'+(i===3?12:6):''}</small></button>`).join('')}<small>Die Testpunkte zählen separat von den XP. Nur Bestwerte vollständiger Runden werden in diesem Browser gespeichert. Freitext bleibt bis zum nächsten Fall sichtbar und wird nicht gespeichert.</small>`)
}
function begin(i,subset){
 level=i;full=!subset;queue=subset||tests[i][2].map((_,j)=>j);marks=pos=0;missed=[];quiz()
}
function quiz(){
 head(3)
 const transfer=level===3,q=tests[level][2][queue[pos]],num=typeof q[1]==='number',count=queue.length
 panel(`<div class="row section"><span class=tag>Niveau ${level+1} · ${pos+1} von ${count}</span><button class=back onclick="testMenu()">Alle Tests</button></div>${meter(pos,count)}<h2>${transfer?q[0]:tests[level][0]}</h2><p>${transfer?q[1]:q[0]}</p><div id=work></div><div id=check role=status></div>`)
 const work=$('#work'),check=$('#check')
 function advance(points){
 marks+=points
 if(points<(transfer?3:1))missed.push(queue[pos])
 if(++pos<count)quiz();else results()
 }
 function grade(ok){
 work.querySelectorAll('button,input').forEach(b=>b.disabled=true)
 check.innerHTML=`<div class="note ${ok?'ok':'bad'}"><b>${ok?'Richtig! +1 Punkt':'Lösung · '+(num?String(q[1]).replace('.',','):q[1].split('|')[0])}</b><br>${q[2]}</div><button class=btn>${pos+1<count?'Nächste Aufgabe':'Auswertung'} ${arrow}</button>`
 check.querySelector('button').onclick=()=>advance(+ok);check.querySelector('button').focus()
 }
 if(transfer){
 work.innerHTML=(q[6]?'<div class=scroll><table>'+q[6].map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>':'')+`<h3>${q[2]}</h3><label for=draft>Deine Begründung</label><textarea id=draft rows=7 placeholder="Beschreibe den Mechanismus und belege deine Schlüsse mit den Angaben im Fall."></textarea><button class=btn id=compare>Mit Musterlösung vergleichen</button><small>Du kannst auch auf Papier arbeiten.</small>`
 $('#compare').onclick=()=>{
 $('#draft').readOnly=true;$('#compare').disabled=true
 check.innerHTML='<h3>Selbstbewertung</h3><p>Vergleiche mit deiner Antwort. Setze je einen Haken für jedes vollständig erfüllte Kriterium. Gleichwertige Formulierungen zählen.</p>'+q.slice(3,6).map(([criterion,solution])=>`<div class=rubric><label><input type=checkbox>${criterion}</label><p>${solution}</p></div>`).join('')+'<button class=btn id=award></button>'
 const points=()=>check.querySelectorAll('input:checked').length
 check.onchange=()=>$('#award').textContent=points()+' von 3 Punkten übernehmen →'
 check.onchange();$('#award').onclick=()=>advance(points());check.scrollIntoView({block:'start'})
 }
 }else if(num){
 work.innerHTML='<form><label>Dein Zahlenwert<input type=text inputmode=decimal required autocomplete=off></label><button class=btn>Prüfen</button></form>'
 const input=work.querySelector('input')
 input.oninput=()=>input.setCustomValidity('')
 work.querySelector('form').onsubmit=e=>{e.preventDefault();const v=input.value.trim().replace(',','.');if(!/^(?:\d+\.?\d*|\.\d+)$/.test(v)){input.setCustomValidity('Gib nur eine Zahl ein, zum Beispiel 1,5.');input.reportValidity();return}grade(Math.abs(Number(v)-q[1])<1e-8)}
 }else{
 const choices=q[1].split('|')
 shuffle([...choices]).forEach(x=>{const b=document.createElement('button');b.className='answer';b.textContent=x;work.append(b);b.onclick=()=>{b.classList.add(x===choices[0]?'good':'bad');grade(x===choices[0])}})
 }
}
function results(){
 head(3)
 const max=queue.length*(level===3?3:1)
 if(full){best[level]=Math.max(best[level]||0,marks);try{localStorage.setItem(testKey,JSON.stringify(best))}catch{save=false}}
 panel(`<div class="section tag">${tests[level][0]} · ${level===3?'Selbstbewertung':'Auswertung'}</div><h2>${marks} von ${max} Punkten</h2>${meter(marks,max)}<p>${missed.length?'Du kannst jetzt '+missed.length+' '+(missed.length===1?'Aufgabe':'Aufgaben')+' gezielt wiederholen.':'Alles gelöst! Du hast in dieser Runde die volle Punktzahl erreicht.'}</p>${missed.length?'<button class=btn onclick="begin(level,missed)">Gezielt wiederholen</button>':''}${level<3?'<button class=btn onclick="begin(level+1)">Zum nächsten Niveau →</button>':''}<button class="btn alt" onclick="begin(level)">Ganzes Niveau wiederholen</button><button class=back onclick="testMenu()">Alle Tests</button>`)
}
