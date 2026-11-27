/*
  Lezione 1 · Informatica e computer
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[1] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[1]=[
 {q:"La parola <strong>«informatica»</strong> nasce dalla fusione di:",o:["information + automatique","informazione + matematica","internet + automatico"],a:0,e:"Due parole francesi: information (informazione) e automatique (automatico)."},
 {q:"L'informatica è:",o:["La scienza che studia solo come si costruiscono i computer.","La scienza che studia il trattamento automatico delle informazioni.","L'insieme dei programmi installati su un PC."],a:1,e:"Non è solo la scienza «dei computer»: studia come rappresentare, elaborare, conservare e trasmettere informazioni."},
 {m:true,q:"Collega ogni esempio all'operazione fondamentale del computer.",cats:["Input","Elaborazione","Memorizzazione","Output"],items:[["Tastiera",0],["Stampante",3],["Microfono",0],["Calcolare il totale della spesa",1],["Salvare una foto per rivederla domani",2],["Altoparlanti",3]],e:"Tastiera e microfono acquisiscono dati (input), stampante e altoparlanti restituiscono risultati (output), il calcolo è elaborazione, salvare è memorizzazione."},
 {q:"Cosa significa che il computer è <strong>programmabile</strong>?",o:["Che si può accendere e spegnere a un orario stabilito.","Che esegue una sequenza di istruzioni (un programma) che si può cambiare.","Che funziona anche senza elettricità."],a:1,e:"Il computer segue le istruzioni di un programma: cambiando programma, cambia quello che fa."},
 {q:"Alla cassa automatica passi il <strong>codice a barre</strong> di un prodotto. Questa operazione è:",o:["Output","Input","Memorizzazione"],a:1,e:"Il lettore di codici a barre acquisisce un dato: è un'operazione di input."},
 {m:true,q:"Vero o falso?",cats:VF,items:[["Lo smartphone è un computer.",0],["Un computer può elaborare dati, ma non memorizzarli.",1],["Lo schermo è un dispositivo di output.",0],["Il programma è la sequenza di istruzioni che il computer segue.",0]],e:"Il computer acquisisce, elabora, memorizza e restituisce dati. Lo smartphone fa tutte e quattro le cose."}
];

LEZIONI.push(()=>(
{n:1, rec:"<strong>Informatica</strong> = trattamento automatico delle informazioni. Il computer svolge 4 operazioni: <strong>input, elaborazione, memorizzazione, output</strong>.", t:"Informatica e computer", d:"Definizione di informatica e computer. Le quattro operazioni fondamentali.", s:[
 {k:"Lezione 1", t:"Da dove viene la parola «informatica»?", h:`
  <div class="fusion">
   <div class="w step"><span class="a">inform</span>ation<small>informazione</small></div>
   <div class="op step">+</div>
   <div class="w step">autom<span class="b">atique</span><small>automatico</small></div>
   <div class="op step">=</div>
   <div class="w res step"><span class="a">inform</span><span class="b">atique</span><small>informatica</small></div>
  </div>
  <p class="lead step" style="margin-top:1em">Due parole francesi fuse in una: <span class="hl">informazione automatica</span>.</p>`},
 {k:"Lezione 1 · Definizione", t:"Che cos'è l'informatica", h:`
  <div class="def">La <strong>scienza</strong> che studia il <strong>trattamento automatico delle informazioni</strong> per mezzo di macchine elettroniche: i computer.</div>
  <p>Non è semplicemente la scienza «dei computer». Studia come…</p>
  <div class="cols">
   <div class="box step"><h3>rappresentare</h3></div>
   <div class="box step"><h3>elaborare</h3></div>
   <div class="box step"><h3>conservare</h3></div>
   <div class="box step"><h3>trasmettere</h3></div>
  </div>
  <p class="muted" style="margin-top:.7em">…le informazioni, in modo automatico ed efficiente.</p>`},
 {k:"Lezione 1 · Definizione", t:"Il computer (elaboratore elettronico)", h:`
  <div class="def">Macchina elettronica <strong>programmabile</strong> capace di <span class="hl">acquisire dati</span> in ingresso, <span class="hl">elaborarli</span> seguendo una sequenza di istruzioni, <span class="hl">restituire un risultato</span> in uscita e <span class="hl">memorizzarli</span> per un uso futuro.</div>
  <div class="box" style="max-width:34em"><span class="label">Parola chiave</span><strong>Programma</strong> = la sequenza di istruzioni che il computer segue per elaborare i dati.</div>`},
 {k:"Lezione 1 · Come funziona", t:"Le quattro operazioni fondamentali", h:`
  <div class="ipo">
   <div class="box step"><span class="tag">1 · INPUT</span><h3>Input</h3><p>Acquisizione dei dati</p><p class="muted" style="font-size:.85em">tastiera, mouse, scanner, microfono…</p></div>
   <div class="arr step">→</div>
   <div class="box core step"><span class="tag">2 · ELABORAZIONE</span><h3>Elaborazione</h3><p>Trasformazione dei dati secondo le istruzioni di un programma</p></div>
   <div class="arr step">→</div>
   <div class="box step"><span class="tag">4 · OUTPUT</span><h3>Output</h3><p>Restituzione del risultato</p><p class="muted" style="font-size:.85em">schermo, stampante, altoparlanti…</p></div>
   <div class="vert step">⇅</div>
   <div class="box mem step"><span class="tag">3 · MEMORIZZAZIONE</span><h3>Memorizzazione</h3><p>Conservazione di dati e risultati per un uso successivo</p></div>
  </div>`},
 {k:"Lezione 1 · Domanda alla classe", t:"Quali «computer» usate tutti i giorni?", h:`
  <div class="ask">Pensateci prima di scoprire le carte</div>
  <div class="cards">
   <div class="card"><h3>Smartphone</h3><dl class="step"><dt>INPUT</dt><dd>touch, microfono, fotocamera</dd><dt>OUTPUT</dt><dd>schermo, altoparlante</dd></dl></div>
   <div class="card"><h3>Smart TV</h3><dl class="step"><dt>INPUT</dt><dd>telecomando, comandi vocali</dd><dt>OUTPUT</dt><dd>immagini e audio</dd></dl></div>
   <div class="card"><h3>Cassa automatica</h3><dl class="step"><dt>INPUT</dt><dd>lettore di codici a barre, carta</dd><dt>OUTPUT</dt><dd>totale sullo schermo, scontrino</dd></dl></div>
   <div class="card"><h3>Bancomat</h3><dl class="step"><dt>INPUT</dt><dd>tessera, PIN dalla tastiera</dd><dt>OUTPUT</dt><dd>banconote, ricevuta</dd></dl></div>
  </div>
  <p class="muted step" style="margin-top:.8em">Tutti acquisiscono dati, li elaborano con un programma, li memorizzano e restituiscono un risultato: sono computer.</p>`}
]}
));
