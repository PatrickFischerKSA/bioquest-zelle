// Je Thema drei Falltypen. n bestimmt die Messwerte eines konkreten Versuchs.
const variants=[
[
n=>['Spuren im Gel',`Eine Gelkammer enthält links ${6*n} µmol eines neutralen Farbstoffs in 2 ml, rechts ${4*n} µmol in 3 ml. Nur der Farbstoff kann frei wechseln. Die Volumina bleiben gleich.`,[
['Wie hoch ist die Konzentration links zu Beginn in µmol/ml?',3*n,`${6*n} µmol geteilt durch 2 ml ergibt ${3*n} µmol/ml.`],
['Welche Messung erwartest du zuerst?','Die rechte Konzentration steigt.|Die linke Konzentration steigt.|Beide Konzentrationen bleiben gleich.','Links sind pro ml mehr Teilchen vorhanden. Der Nettostrom verläuft nach rechts.',0],
['Welche Konzentration stellt sich in µmol/ml ein?',2*n,`Teile die Gesamtmenge ${10*n} durch 5 ml.`],
['Wie viele µmol nimmt die rechte Kammer netto auf?',2*n,`Rechts liegen zuletzt ${6*n} statt ${4*n} µmol vor. Die Differenz beträgt ${2*n} µmol.`]]],
n=>['Ein unsichtbarer Austausch',`Zwei gleich grosse Räume enthalten je ${10*n} Teilchen desselben Stoffes. Anfangs sind alle linken Teilchen markiert. In jedem Zeitschritt wechseln exakt 20 % jeder Teilchengruppe gleichzeitig die Seite. Die Markierung beeinflusst die Bewegung nicht. Rechne mit Erwartungswerten.`,[
['Wie viele markierte Teilchen wechseln im ersten Schritt nach rechts?',2*n,`Ein Fünftel von ${10*n} ergibt ${2*n}.`],
['Wie viele Teilchen wechseln im ersten Schritt insgesamt die Seite?',4*n,`Beide Seiten geben je ${2*n} Teilchen ab. Addiere beide Ströme.`],
['Wie viele markierte Teilchen erwartest du rechts nach zwei Schritten?',3.2*n,`Rechts bleiben 80 % von ${2*n}, dazu kommen 20 % von ${8*n}.`],
['Warum nimmt die Zahl markierter Teilchen rechts zu, obwohl die Gesamtmenge gleich bleibt?','Nur für die Markierung besteht ein Konzentrationsgefälle.|Die Markierung liefert Bewegungsenergie.|Rechts sammeln sich alle Teilchen an.','Die Gesamtströme gleichen sich aus, die der markierten Teilchen anfangs noch nicht.',3]]],
n=>['Eine Zelle verbraucht Sauerstoff',`Die Sauerstoffkonzentration aussen bleibt bei ${5*n} µmol/l, innen liegt sie zunächst bei ${3*n} µmol/l. Pro µmol/l Differenz strömen netto 2 pmol pro Minute hinein. Die Zelle verbraucht konstant ${2*n} pmol pro Minute.`,[
['Wie gross ist der anfängliche Nettozustrom durch die Membran in pmol/min?',4*n,`Die Differenz ${2*n} wird mit 2 multipliziert.`],
['Um wie viele pmol pro Minute wächst der Vorrat im ersten Moment?',2*n,`Ziehe den Verbrauch ${2*n} vom Zustrom ${4*n} ab.`],
['Bei welcher Innenkonzentration in µmol/l bleibt der Vorrat konstant?',4*n,`Für den Verbrauch braucht es eine Differenz von ${n}. Innen sind es dann ${5*n} − ${n}.`],
['Der Verbrauch fällt dauerhaft weg. Welchen Endzustand erwartest du?','Gleiche Konzentrationen bei weiterem Austausch|Keine Bewegung mehr|Eine höhere Innenkonzentration als aussen','Ohne Verbrauch gleicht der passive Austausch die Konzentrationen aus.',3]]]
],
[
n=>['Die gefaltete Austauschfläche',`Eine Membran überträgt ${6*n} µmol/min. Die Rate ist proportional zu Fläche × Konzentrationsdifferenz / Dicke. Durch Faltung verdreifacht sich die Fläche. Eine Beschichtung verdoppelt gleichzeitig die Dicke. Die Konzentrationsdifferenz bleibt gleich.`,[
['Welche neue Rate ergibt sich in µmol/min?',9*n,`${6*n} × 3 / 2 ergibt ${9*n}.`],
['Wie gross wäre die Rate mit Faltung allein in µmol/min?',18*n,`Ohne Beschichtung zählt nur der Flächenfaktor 3. Das ergibt ${18*n}.`],
['Die typische Zeit für den ursprünglichen Weg war '+n+' ms. Wie viele ms braucht es durch die doppelte Dicke bei quadratischer Wegabhängigkeit?',4*n,`Die Zeit wächst mit dem Quadrat der Strecke. 4 × ${n} = ${4*n}.`],
['Was erklärt eine höhere Gesamtrate trotz längerer Einzelwege?','Mehr parallele Wege gleichen die grössere Dicke mehr als aus.|Die Faltung beschleunigt jedes Teilchen.|Durch die Beschichtung entsteht ATP.','Mehr Fläche erlaubt mehr gleichzeitige Durchtritte.',0]]],
n=>['Mikrokanäle im Vergleich',`In einem ruhenden Medium beträgt die typische Diffusionszeit für 10 µm genau ${4*n} ms. Sie wächst mit dem Quadrat der Strecke. Ein zweites Medium halbiert die Zeit bei jeder gegebenen Strecke.`,[
['Wie viele ms braucht ein Weg von 30 µm im ersten Medium?',36*n,`Dreifacher Weg, neunfache Zeit. 9 × ${4*n} = ${36*n}.`],
['Wie viele ms sind für 15 µm im zweiten Medium typisch?',4.5*n,`${4*n} × 1,5² / 2 ergibt ${4.5*n} ms.`],
[`Welche Strecke in µm gehört im ersten Medium zu ${64*n} ms?`,40,`Die Zeit ist 16-mal so lang wie ${4*n} ms. Die Strecke ist viermal so lang wie 10 µm.`],
['Wie prüfst du gezielt den Einfluss des Mediums?','Vergleiche dieselbe Strecke und dasselbe Teilchen bei gleicher Temperatur.|Ändere gleichzeitig die Temperatur und das Medium.|Verwende im zweiten Medium grössere Teilchen.','Die übrigen Einflussgrössen müssen gleich bleiben.',3]]],
n=>['Die undichte Messkammer',`Bei einer Konzentrationsdifferenz von 2 Einheiten misst du ${3*n} Teilchen pro Sekunde, bei 6 Einheiten ${7*n}. Der Sensor addiert zur proportionalen Diffusionsrate einen konstanten Hintergrund. Die Membran bleibt unverändert.`,[
['Wie gross ist der Anstieg der Rate pro zusätzlicher Differenzeinheit?',n,`(${7*n} − ${3*n}) / (6 − 2) = ${n}. Der Hintergrund fällt bei der Subtraktion weg.`],
['Was zeigt der Sensor bei Differenz null in Teilchen pro Sekunde?',n,`Ziehe vom ersten Messwert den Beitrag bei Differenz 2 ab. ${3*n} − ${2*n} = ${n}.`],
['Wie gross ist die tatsächliche Diffusionsrate bei Differenz 5 in Teilchen pro Sekunde?',5*n,`Ohne Hintergrund gilt 5 × ${n} = ${5*n}.`],
['Welche Kontrollmessung prüft den angenommenen Hintergrund direkt?','Die Anzeige bei beidseits gleicher Konzentration|Die Temperatur der Flüssigkeit allein|Die Anzeige bei maximalem Gefälle','Bei Differenz null ist die Nettodiffusion null. Ein Restwert zeigt den Hintergrund.',3]]]
],
[
n=>['Konkurrenz am Carrier',`Bei konstantem Gefälle beträgt der Gesamtstrom ${10*n} µmol/min. Ein selektiver Blocker schaltet alle Carrier aus. Es bleiben ${2*n} µmol/min. Nach Auswaschen des Blockers und Zugabe eines Konkurrenten misst du ${6*n} µmol/min. Der direkte Lipidweg bleibt unverändert.`,[
['Wie gross ist der ursprüngliche Carrierstrom in µmol/min?',8*n,`Ziehe den Lipidstrom ab. ${10*n} − ${2*n} = ${8*n}.`],
['Wie gross ist der Carrierstrom mit Konkurrent in µmol/min?',4*n,`Auch hier den Lipidstrom abziehen. ${6*n} − ${2*n} = ${4*n}.`],
['Wie viel Prozent des ursprünglichen Carrierstroms gehen durch Konkurrenz verloren?',50,`${4*n} von ${8*n} gehen verloren. Der Bezugswert ist der Carrierstrom allein.`],
['Was stützt die Konkurrenz am ehesten?','Beide Stoffe können dieselbe Bindungsstelle besetzen.|Beide Stoffe müssen ATP spalten.|Der Lipidweg ist vollständig blockiert.','Ein konkurrierender Stoff kann verfügbare Bindungsplätze verringern. Daraus folgt noch kein Energiebedarf.',3]]],
n=>['Zwei Membranen',`Membran A enthält nur Lipide. Membran B enthält zusätzlich Carrier. Die Tabelle zeigt Nettoraten in µmol/min. Beide Membranen haben dieselbe Fläche und denselben Lipidweg.`,[
['Wie gross ist der reine Carrierstrom bei Differenz 2 in µmol/min?',3*n,`B minus A ergibt ${5*n} − ${2*n} = ${3*n}.`],
['Um wie viele µmol/min steigt der Carrierstrom von Differenz 2 auf 4?',n,`Bei 4 sind es ${4*n}, bei 2 sind es ${3*n}. Die Zunahme beträgt ${n}.`],
['Welcher Anteil der Rate von B bei Differenz 4 entfällt auf den Lipidweg? In Prozent.',50,`A liefert ${4*n} von insgesamt ${8*n}. Das ist die Hälfte.`],
['Welche Folgerung ist durch die Daten gedeckt?','Der Carrierbeitrag wächst schwächer als proportional.|Der Carrier ist sicher eine ATP-Pumpe.|Die Lipidschicht ist bei Differenz 4 gesättigt.','Die isolierten Beiträge steigen im Verhältnis 2 zu 3 zu 4, obwohl sich die Differenz jeweils verdoppelt.',2]],
[['Differenz',1,2,4],['A',n,2*n,4*n],['B',3*n,5*n,8*n]]],
n=>['Ein begrenzter Durchsatz',`Eine Modellmembran trägt ${10*n} identische Carrier. Jeder transportiert bei Sättigung 6 Moleküle pro Sekunde. Ein zusätzlicher passiver Lipidweg bewegt unter den Versuchsbedingungen ${5*n} Moleküle pro Sekunde in dieselbe Richtung.`,[
['Wie viele Moleküle pro Sekunde können die Carrier zusammen maximal übertragen?',60*n,`${10*n} Carrier mal 6 ergibt ${60*n}.`],
['Wie gross ist der Gesamtstrom bei gesättigten Carriern in Molekülen pro Sekunde?',65*n,`Die parallelen Wege addieren sich zu ${60*n} + ${5*n}.`],
['Ein Hemmstoff legt 30 % der Carrier still. Welcher Gesamtstrom bleibt bei Sättigung pro Sekunde?',47*n,`70 % von ${60*n} plus der unveränderte Lipidweg von ${5*n} ergeben ${47*n}.`],
['Was passiert bei weiter wachsendem Gefälle und konstant gesättigten Carriern?','Der Lipidstrom kann weiter zunehmen.|Der Gesamtstrom muss konstant bleiben.|Der Carrierstrom verdoppelt sich immer mit dem Gefälle.','Die Kapazitätsgrenze betrifft die Carrier. Die direkte Diffusion kann weiter zunehmen.',2]]]
],
[
n=>['Die verdünnte Lösung',`Eine flexible Blase enthält ${2*n} ml einer Lösung mit 300 mmol/l eingeschlossenen Teilchen. Im grossen Bad sind es 200 mmol/l. Nur Wasser passiert die Membran. Druckunterschiede werden vernachlässigt.`,[
['Wie viele µmol eingeschlossene Teilchen enthält die Blase?',600*n,`1 mmol/l entspricht 1 µmol/ml. Multipliziere ${2*n} ml mit 300 µmol/ml.`],
['Wie gross wird das Endvolumen in ml?',3*n,`Die Menge bleibt konstant. ${600*n} µmol geteilt durch 200 µmol/ml ergibt ${3*n} ml.`],
['Wie viele ml Wasser sind netto eingetreten?',n,`Ziehe das Anfangsvolumen ab. ${3*n} − ${2*n} = ${n}.`],
['Ein starrer Rahmen begrenzt die Ausdehnung. Was kann den Einstrom früher stoppen?','Ein steigender Innendruck|Eine höhere Innenkonzentration bei gleichem Druck|Eine grössere Membranfläche allein','Der hydrostatische Gegendruck kann den osmotischen Antrieb ausgleichen.',2]]],
n=>['Zwei gelöste Stoffe',`Eine dehnbare Blase enthält ${3*n} ml mit 200 mmol/l Zucker und 100 mmol/l Harnstoff. Aussen liegen 300 mmol/l Zucker und 100 mmol/l Harnstoff vor. Zucker bleibt eingeschlossen, Harnstoff und Wasser können wechseln. Das Bad ist gross, der Gegendruck vernachlässigbar.`,[
['Wie gross ist anfangs der Überschuss der gesamten Teilchenkonzentration aussen in mmol/l?',100,'Aussen 400, innen 300 mmol/l. Die Differenz beträgt 100.'],
['Was passiert anfangs mit dem Volumen?','Es nimmt ab.|Es nimmt zu.|Es bleibt gleich, weil Harnstoff passieren kann.','Die konzentriertere Zuckerlösung aussen bewirkt einen Wasserverlust.',1],
['Wie gross ist das Endvolumen in ml?',2*n,`Harnstoff gleicht sich aus. Für den Zucker gilt 200 × ${3*n} / 300 = ${2*n} ml.`],
['Wie viele µmol Harnstoff sind im Endzustand in der Blase?',200*n,`Die Harnstoffkonzentration liegt zuletzt bei 100 µmol/ml. Multipliziere mit ${2*n} ml.`]]],
n=>['Das Doppelgefäss',`Zwei Kammern sind durch eine bewegliche, nur für Wasser durchlässige Trennwand verbunden. Das Gesamtvolumen bleibt ${8*n} ml. Anfangs haben beide Seiten gleich viel Wasser. Links sind ${6*n} µmol, rechts ${2*n} µmol Zucker gelöst. Druckunterschiede sind vernachlässigbar. Das Eigenvolumen des Zuckers wird ignoriert.`,[
['In welche Richtung bewegt sich die Trennwand, wenn Wasser strömt?','Nach rechts, weil das linke Volumen wächst.|Nach links, weil Wasser nach rechts fliesst.|Sie bleibt wegen der gleichen Anfangsvolumina stehen.','Links ist mehr Zucker pro ml gelöst. Wasser wandert nach links und die linke Kammer wird grösser.',0],
['Wie hoch ist die gemeinsame Endkonzentration in µmol/ml?',1,`Die Gesamtmenge ${8*n} µmol geteilt durch ${8*n} ml ergibt 1 µmol/ml.`],
['Wie gross ist das linke Endvolumen in ml?',6*n,`Für ${6*n} µmol bei 1 µmol/ml braucht es ${6*n} ml.`],
['Wie viele ml Wasser verlassen die rechte Seite netto?',2*n,`Rechts sinkt das Volumen von ${4*n} auf ${2*n} ml. Die Differenz beträgt ${2*n} ml.`]]]
],
[
n=>['Der Rettungsversuch',`Ein Blattstück wiegt frisch ${10*n} g. Nach einem Salzbad wiegt es ${8*n} g und nach der Erholung in Wasser ${9*n} g. Vor jedem Wiegen wird gleich abgetupft. Wir nehmen an, dass sich nur der Wassergehalt ändert.`,[
['Wie viele Gramm Wasser gingen im Salzbad netto verloren?',2*n,`${10*n} − ${8*n} = ${2*n} g.`],
['Wie gross ist der Verlust in Prozent der Frischmasse?',20,`${2*n} geteilt durch ${10*n} mal 100 ergibt 20 %.`],
['Wie viel Prozent des verlorenen Wassers hat das Stück zurückgewonnen?',50,`Die Zunahme um ${n} g entspricht der Hälfte des Verlusts von ${2*n} g.`],
['Was zeigt, dass die Plasmolyse einzelner Zellen rückgängig war?','Der Zellinhalt liegt nach vorheriger Ablösung wieder an der Wand.|Die Gesamtmasse ist weiterhin unter der Frischmasse.|Die Zellwand schrumpft sichtbar.','Die mikroskopische Beobachtung prüft die einzelne Zelle direkt.',3]]],
n=>['Die Nullstelle im Diagramm',`Eine Klasse misst die Massenänderung von Kartoffelstücken. Bei ${10*n} mmol/l Zucker beträgt sie +6 %, bei ${10*n+80} mmol/l −2 %. Nimm zwischen diesen Punkten einen linearen Verlauf an.`,[
['Um wie viele Prozentpunkte sinkt der Wert pro 10 mmol/l? Gib den Betrag an.',1,'8 Prozentpunkte verteilen sich auf acht Schritte von 10 mmol/l.'],
['Bei welcher Konzentration in mmol/l liegt der geschätzte Nulldurchgang?',10*n+60,`Für sechs Prozentpunkte braucht es 60 mmol/l mehr. ${10*n} + 60 = ${10*n+60}.`],
[`Welchen Massenzuwachs in Prozent erwartest du bei ${10*n+40} mmol/l?`,2,'In der Mitte des Intervalls liegt auch der Mittelwert der Änderungen. (+6 − 2) / 2 = 2.'],
['Was macht die Schätzung verlässlicher?','Mehrere Stücke pro Konzentration und zusätzliche Werte nahe der Nullstelle|Nur die beiden äussersten Werte behalten|Die Stücke je nach Konzentration unterschiedlich lange einlegen','Wiederholungen zeigen die Streuung. Zusätzliche Messpunkte prüfen die lineare Annahme.',0]]],
n=>['Turgor unter dem Mikroskop',`Von ${10*n} beobachteten Pflanzenzellen zeigen nach dem Salzbad ${8*n} eine Ablösung des Zellinhalts von der Wand. Nach dem Umsetzen in Wasser zeigen noch ${2*n} dieser Zellen die Ablösung. Es werden dieselben Zellen verfolgt.`,[
['Wie viel Prozent aller Zellen waren nach dem Salzbad plasmolysiert?',80,`${8*n} von ${10*n} sind 80 %.`],
['Bei wie vielen Zellen ist die Ablösung zurückgegangen und vollständig verschwunden?',6*n,`${8*n} − ${2*n} = ${6*n}.`],
['Wie viel Prozent der anfangs plasmolysierten Zellen zeigen danach keine Ablösung mehr?',75,`Der Bezugswert sind ${8*n} betroffene Zellen. ${6*n} / ${8*n} × 100 = 75 %.`],
['Was lässt sich über die weiterhin abgelösten Zellen folgern?','Ein längerer Beobachtungszeitraum könnte verzögerte Erholung zeigen.|Sie sind nachweislich alle abgestorben.|Ihr Turgor muss maximal sein.','Die Momentaufnahme unterscheidet eine verzögerte Deplasmolyse nicht sicher von einer dauerhaften Schädigung.',3]]]
],
[
n=>['Das ATP-Budget',`Eine Modellzelle setzt pro Minute ${10*n} ATP für die Natrium-Kalium-Pumpe ein. Pro ATP befördert sie drei Natriumionen hinaus. Ein Leck lässt ${6*n} Natriumionen pro Minute zurückströmen. Der einzige weitere Eintrittsweg ist SGLT1 mit zwei Natriumionen pro Glucose. Die Natriummenge bleibt konstant.`,[
['Wie viele Natriumionen verlassen die Zelle pro Minute?',30*n,`${10*n} ATP mal 3 ergibt ${30*n} Ionen.`],
['Wie viele Natriumionen gelangen pro Minute über SGLT1 zurück?',24*n,`Ziehe die ${6*n} Leckionen vom gesamten Rückstrom von ${30*n} ab.`],
['Wie viele Glucosemoleküle nimmt die Zelle pro Minute auf?',12*n,`Je zwei Natriumionen begleiten eine Glucose. ${24*n} / 2 = ${12*n}.`],
['Das Leck wird grösser, die Pumpenleistung bleibt gleich. Welche Folge ist bei erneut konstanter Natriummenge zu erwarten?','Weniger Glucoseaufnahme über SGLT1|Mehr Glucoseaufnahme über SGLT1|Unveränderte Aufnahme bei beliebig grossem Leck','Für den gekoppelten Einstrom bleibt weniger von der durch die Pumpe ausgeglichenen Natriummenge übrig.',2]]],
n=>['Zwei Seiten der Darmzelle',`Pro Minute gelangen ${8*n} Glucosemoleküle über SGLT1 in eine Zelle. Über GLUT2 treten netto ${5*n} aus. Die Zelle verbraucht ${n} Moleküle pro Minute. Die Raten bleiben über drei Minuten konstant. Je Glucose gelangen zwei Natriumionen über SGLT1 hinein.`,[
['Wie viele Glucosemoleküle kommen pro Minute zum Zellvorrat hinzu?',2*n,`Einstrom minus Ausstrom minus Verbrauch ergibt ${8*n} − ${5*n} − ${n} = ${2*n}.`],
['Um wie viele Moleküle steigt der Vorrat in drei Minuten?',6*n,`Drei Minuten mal ${2*n} Moleküle pro Minute.`],
['Wie viele Natriumionen strömen in diesen drei Minuten über SGLT1 ein?',48*n,`Der gesamte Einstrom zählt. 3 × ${8*n} × 2 = ${48*n}.`],
['Später übersteigt die Glucosekonzentration im Blut die in der Zelle. Was folgt für GLUT2?','Die Nettorichtung kehrt sich um.|GLUT2 wird zur ATP-Pumpe.|GLUT2 transportiert nur noch Natrium.','GLUT2 lässt Glucose mit ihrem jeweiligen Konzentrationsgefälle passieren.',3]]],
n=>['Pumpe auf Reserve',`Nach dem Ausschalten der ATP-Pumpe reicht das Natriumgefälle im vereinfachten Modell noch für ${12*n} einströmende Natriumionen. Davon gelangen 25 % durch ein Leck hinein. Der Rest strömt über SGLT1 mit zwei Ionen pro Glucose ein. Danach reicht das Gefälle für die Aufnahme gegen das Glucosegefälle nicht mehr aus.`,[
['Wie viele Natriumionen gehen durch das Leck?',3*n,`Ein Viertel von ${12*n} ergibt ${3*n}.`],
['Wie viele Glucosemoleküle lassen sich mit dem verbleibenden gekoppelten Einstrom aufnehmen?',4.5*n,`${9*n} gekoppelte Natriumionen geteilt durch zwei ergeben ${4.5*n}.`],
['Wie viele ATP wären nötig, um alle eingeströmten Natriumionen wieder hinauszupumpen, wenn die Pumpe drei Ionen pro ATP entfernt?',4*n,`Auch die Leckionen zählen. ${12*n} / 3 = ${4*n}.`],
['Weshalb setzt die Aufnahme erst verzögert aus?','Das zuvor aufgebaute Gefälle liefert vorübergehend Energie.|SGLT1 speichert ATP in der Glucose.|GLUT2 übernimmt die Funktion der Pumpe.','Die Pumpe erhält den Gradienten aufrecht. Nach ihrem Ausfall baut er sich erst allmählich ab.',2]]]
]]
function buildPaper(plan){
 if(!plan)return originalCases
 return plan.map(([v,n],k)=>{
 const make=variants[k][v],base=originalCases[k], [name,context,items,table]=make(n)
 const [,practice,extra,extraTable]=make(n+2)
 const [slot,...deep]=reasoning[k][v]
 items[slot]=deep
 const qs=items.map(([prompt,a,why,ref],j)=>{
 const [q,b,explain]=extra[j]
 const drill=typeof a==='number'?[practice+' '+(extraTable?extraTable.map(row=>row.join(' / ')).join(' · ')+'. ':'')+q,b,explain]:j===slot?practiceConcepts[k][v]:base[4][ref].slice(3)
 return [prompt,a,why,...drill]
 })
 return [base[0],name,[
 'Vergleiche zunächst die Mengen pro Volumen. Unterscheide anschliessend zwischen einzelnen Bewegungen und der Nettobilanz.',
 'Halte fest, welche Grösse du berechnest. Unterscheide Rate, Strecke und Zeit und prüfe die Bedingungen der Messung.',
 'Trenne den Carrierstrom vom direkten Weg durch die Lipidschicht. Wähle bei Prozentangaben den passenden Bezugswert.',
 'Prüfe, welche Teilchen die Membran passieren. Bilanziere die eingeschlossenen Stoffe vor und nach der Volumenänderung.',
 'Achte auf den Bezugswert der Prozentangabe und unterscheide die Messung am Gewebe von der Beobachtung einzelner Zellen.',
 'Notiere zuerst alle Zu- und Abflüsse. Rechne die Zahl der Ionen erst danach in Glucose oder ATP um.'
 ][k],context,qs,table]
 })
}
// Vertiefungsfrage pro Fall mit zugehörigem Training aus den ursprünglichen Lernzielen.
const reasoning=[
[
[0,'Weshalb wäre der einfache Mittelwert der beiden Anfangskonzentrationen hier ungeeignet?','Die grössere Kammer trägt mit mehr Volumen zur Mischung bei.|Die Membran zerstört Farbstoff.|Die Konzentration hängt nur von der Teilchenmasse ab.','Bei verschiedenen Volumina zählt der gewichtete Mittelwert. Teile die gesamte Stoffmenge durch das gesamte Volumen.',1],
[1,'Die Anfangsmarkierung wird auf beide Räume gleichmässig verteilt. Was ändert sich?','Die Markierung zeigt von Beginn an keinen Nettostrom.|Alle Durchtritte stoppen.|Die markierten Teilchen wechseln nur nach links.','Gleich grosse markierte Gruppen geben in beide Richtungen denselben Anteil ab.',3],
[1,'Bei unveränderter Aussenseite verdoppelt sich die Durchlässigkeit. Was gilt bei gleichem Verbrauch im neuen stationären Zustand?','Die nötige Konzentrationsdifferenz halbiert sich.|Die nötige Differenz verdoppelt sich.|Die Innenkonzentration wird zwingend null.','Der Zustrom muss dem Verbrauch entsprechen. Doppelte Durchlässigkeit benötigt dafür die halbe Differenz.',0]],
[
[1,'Ein Teil der Falten liegt so eng aneinander, dass kein Stoff dorthin gelangt. Welche Folge erwartest du?','Die wirksame Fläche ist kleiner als die geometrische Fläche.|Die Schicht wird überall dünner.|Die Wärmebewegung endet dort.','Nur erreichbare Flächen tragen zum Austausch bei.',0],
[2,'Neben Diffusion tritt eine gerichtete Strömung auf. Wie wirkt sich das auf deine Auswertung aus?','Eine kürzere Ankunftszeit beweist keine schnellere Diffusion.|Die quadratische Zeitregel gilt für jede Strömung exakt.|Diffusion kommt vollständig zum Erliegen.','Strömung transportiert Teilchen zusätzlich. Die Ankunftszeit misst dann beide Effekte.',3],
[1,'Der Hintergrund wird vor jeder Messung auf null gesetzt. Was ändert sich am Diagramm der Rate gegen die Differenz?','Die Gerade geht durch den Ursprung, die Steigung bleibt gleich.|Die Steigung wird null.|Die Gerade dreht sich um den ursprünglichen Achsenabschnitt.','Ein konstanter Summand verschiebt die Gerade parallel.',3]],
[
[2,'Welche Kontrolle prüft, ob der Konkurrent auch die Lipidschicht beeinflusst?','Identische Membran ohne Carrier mit und ohne Konkurrent messen|Nur die Carrierzahl verdoppeln|Die Temperatur beider Membranen ändern','Ohne Carrier bleibt der direkte Weg isoliert messbar.',0],
[2,'Membran A wäre versehentlich doppelt so gross wie B. Wie korrigierst du den Vergleich bei gleichmässigem Lipidstrom pro Fläche?','Vor dem Abziehen die Rate von A halbieren.|Die Rate von A verdoppeln.|Die gesamte Rate von B halbieren.','Für die Fläche von B trägt der Lipidweg nur die halbe Rate von A bei.',0],
[1,'Woran erkennst du eine Verdopplung der Carrierzahl bei gleichem Durchsatz pro Carrier?','Der maximale reine Carrierstrom verdoppelt sich.|Die Lipidschicht wird undurchlässig.|Jeder einzelne Carrier arbeitet doppelt so schnell.','Jeder zusätzliche Carrier eröffnet einen parallelen Weg.',2]],
[
[0,'Die Blase wird stattdessen in eine Lösung mit 300 mmol/l derselben undurchlässigen Teilchen gelegt. Was geschieht?','Das Volumen bleibt im Mittel stabil.|Die Blase wächst weiterhin.|Das Wasser bewegt sich gar nicht mehr.','Bei gleichem Druck und gleicher Konzentration gibt es keinen Nettowasserstrom.',3],
[0,'Was gilt für Harnstoff unmittelbar vor dem ersten Wasserverlust?','Er hat noch kein eigenes Konzentrationsgefälle.|Er strömt wegen des Zuckers sofort vollständig aus.|Er kann die Hülle nicht passieren.','Beidseits liegen 100 mmol/l Harnstoff vor. Erst die Volumenänderung verändert diese Bilanz.',1],
[1,'Würde die Trennwand fixiert, könnte sich ein Gegendruck aufbauen. Auf welcher Seite wäre der Druck im Gleichgewicht höher?','Links|Rechts|Der Druck bleibt zwingend gleich.','Der osmotische Einstrom nach links kann durch höheren Druck links ausgeglichen werden.',2]],
[
[1,'Warum muss das Blattstück vor jeder Wägung gleich abgetupft werden?','Anhaftende Flüssigkeit kann Wasseraufnahme vortäuschen.|Nur so bleiben die Zellwände fest.|Dadurch wird die Osmose rückgängig gemacht.','Anhaftendes Wasser erhöht die gemessene Masse ohne in die Zellen eingetreten zu sein.',1],
[0,'Was gilt, falls die Messkurve zwischen beiden Punkten deutlich gekrümmt ist?','Die lineare Schätzung kann vom tatsächlichen Nulldurchgang abweichen.|Die Nullstelle liegt sicher exakt in der Mitte.|Die Messwerte müssen vertauscht werden.','Die Interpolation setzt einen linearen Verlauf voraus. Zusätzliche Punkte prüfen diese Annahme.',0],
[0,'Warum ist es wichtig, genau dieselben Zellen zu verfolgen?','Die Erholung lässt sich einzelnen zuvor betroffenen Zellen zuordnen.|Alle Zellen nehmen dann gleich viel Wasser auf.|Die Membran wird dadurch wasserdicht.','Verschiedene Stichproben können unterschiedlich empfindliche Zellen enthalten.',3]],
[
[0,'Welche Annahme erlaubt es, den Rückstrom direkt aus der Pumpenleistung zu bestimmen?','Die Natriummenge der Zelle bleibt konstant.|Die ATP-Konzentration ist null.|Glucose kann nicht transportiert werden.','Nur bei unveränderter Menge gleichen sich Ein- und Ausstrom aus.',1],
[1,'GLUT2 wird kurzfristig blockiert. SGLT1 und Verbrauch bleiben zunächst unverändert. Was geschieht?','Der Glucosevorrat wächst schneller.|Der Vorrat wächst langsamer.|Der Vorrat bleibt konstant.','Ein Abfluss fällt weg, während Aufnahme und Verbrauch bestehen bleiben.',3],
[0,'Das Leck wird vor dem Pumpenausfall geschlossen. Was ändert sich bei gleichem anfänglichem Natriumgefälle im Modell?','Mehr Natrium kann die Glucoseaufnahme antreiben.|Weniger Natrium bleibt für SGLT1.|SGLT1 spaltet jetzt ATP.','Der Anteil, der zuvor am Cotransporter vorbeifloss, steht nun für die Kopplung zur Verfügung.',1]]
]
const practiceConcepts=[
[
['In 1 ml liegen 30 µmol, in 9 ml liegen 10 µmol. Wie gross ist die Mischkonzentration in µmol/ml?',4,'40 µmol verteilen sich auf 10 ml.'],
['In gleich grossen Räumen sind links 80 und rechts 20 markierte Teilchen. Je 10 % wechseln hinüber. Wie viele markierte Teilchen gehen netto nach rechts?',6,'Acht wechseln nach rechts und zwei nach links.'],
['Ein Sensor verbraucht konstant 18 Einheiten. Pro Einheit Konzentrationsdifferenz kommen 6 Einheiten nach. Welche Differenz hält die Menge konstant?',3,'18 / 6 = 3.']
],[
['Von 80 cm² sind 25 % unzugänglich. Wie viele cm² sind wirksam?',60,'75 % von 80 cm² sind 60 cm².'],
['Nur das warme Wasser wurde gerührt. Weshalb lässt sich der Temperatureffekt nicht isolieren?','Strömung und Wärme wirken gleichzeitig.|Die Wärmebewegung stoppt.|Strömung verlangsamt jedes Teilchen.','Zum Vergleich müssen die Strömungsbedingungen übereinstimmen.'],
['Bei einem Messwert von 27 zeigt der Nullversuch 5. Wie hoch ist die um den konstanten Hintergrund korrigierte Rate?',22,'Ziehe 5 von 27 ab.']
],[
['Wie prüfst du, ob ein Hemmstoff auch den Lipidweg beeinflusst?','Vergleiche reine Lipidmembranen mit und ohne Hemmstoff.|Vergleiche zwei Hemmstoffe nur an Carriern.|Erhöhe die Temperatur.','Ohne Carrier bleibt nur der Lipidweg übrig.'],
['Über 30 cm² treten 90 Moleküle pro Sekunde. Wie viele sind es unter gleichen Bedingungen bei 10 cm²?',30,'Ein Drittel der Fläche überträgt ein Drittel der Menge.'],
['Wie viele Moleküle transportieren 18 gesättigte Carrier bei je 4 Durchtritten pro Sekunde in einer Sekunde?',72,'18 × 4 = 72.']
],[
['Zwei gleich konzentrierte Zuckerlösungen sind durch eine wasserpermeable Membran getrennt. Was gilt bei gleichem Druck?','Die Wasserströme gleichen sich aus.|Es bewegt sich kein Wasser.|Zucker wird aktiv befördert.','Auch im Gleichgewicht finden einzelne Durchtritte statt.'],
['Links und rechts liegen je 40 mmol/l Harnstoff vor, rechts zusätzlich Zucker. Besteht ein Konzentrationsgefälle für Harnstoff?','Nein|Ja, nach links|Ja, nach rechts','Vergleiche jeweils nur die Konzentration desselben Stoffes.'],
['Eine Blase nimmt Wasser auf, ohne Zucker zu verlieren. Welcher Effekt kann den Einstrom zusätzlich zur Verdünnung stoppen?','Steigender Innendruck|Sinkender Innendruck|Eine grössere Membranfläche','Hydrostatischer Druck kann den osmotischen Einstrom ausgleichen.']
],[
['Ein Stück wiegt nass 8,5 g und abgetupft 8,1 g. Wie viele Gramm würde man ohne Abtupfen zu viel messen?',0.4,'8,5 − 8,1 = 0,4 g.'],
['Wie prüfst du, ob eine lineare Schätzung zwischen zwei Punkten passt?','Weitere Zwischenwerte messen|Nur die Einheit ändern|Weniger Messungen vornehmen','Zwischenwerte zeigen Abweichungen von der Geraden.'],
['Wie belegst du die Erholung einer bestimmten Zelle?','Verfolge dieselbe Zelle vor und nach dem Wasserwechsel.|Wiege ein zweites Blatt.|Beobachte nur die Zellwand einer anderen Zelle.','Eine direkte Verlaufsbeobachtung hält die Identität der Zelle fest.']
],[
['Die Natriummenge bleibt stabil. Pro Minute werden 90 Ionen hinausgepumpt. Wie viele müssen insgesamt eintreten?',90,'Bei gleichbleibendem Vorrat sind Ein- und Ausstrom gleich gross.'],
['100 Moleküle treten ein, 30 werden verbraucht. Der Ausgang ist blockiert. Wie viele Moleküle kommen zum Vorrat hinzu?',70,'100 − 30 − 0 = 70.'],
['Von 100 Natriumionen gehen 20 durch ein Leck. Zwei der übrigen begleiten je eine Glucose. Wie viele Glucosemoleküle werden transportiert?',40,'(100 − 20) / 2 = 40.']
]]
