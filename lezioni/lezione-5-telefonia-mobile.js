/*
  Lezione 5 · Telefonia mobile
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[5] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[5]=[
 {m:true,q:"Collega ogni novità alla generazione di rete mobile.",cats:["1G","2G","3G","4G","5G"],items:[["Solo chiamate vocali, rete analogica",0],["Nascono gli SMS",1],["Si naviga sul web dal telefono",2],["Streaming video in HD",3],["Auto a guida autonoma e Internet delle Cose",4]],e:"Ogni generazione aggiunge qualcosa: voce, SMS, web, alta velocità, latenza quasi zero."},
 {q:"Che cos'è la <strong>latenza</strong>?",o:["La velocità di ricarica della batteria.","Il tempo di risposta della rete.","Il numero di antenne in una città."],a:1,e:"È il tempo che passa tra l'invio di un comando e la risposta. Con il 5G è quasi azzerata."},
 {q:"Quale sensore permette di <strong>pagare</strong> avvicinando lo smartphone al POS?",o:["GPS","NFC","Accelerometro"],a:1,e:"L'NFC comunica a distanza molto ravvicinata ed è usato per i pagamenti."},
 {q:"Quale sensore usa Google Maps per sapere <strong>dove ti trovi</strong>?",o:["GPS","NFC","Fotocamera"],a:0,e:"Il GPS rileva la posizione grazie ai satelliti."},
 {m:true,q:"Vero o falso?",cats:VF,items:[["Il 2G ha introdotto la tecnologia digitale.",0],["Il 3G permetteva solo chiamate vocali.",1],["Il 5G permette di collegare moltissimi dispositivi contemporaneamente.",0],["Lo smartphone raccoglie dati, li elabora con le app e li trasmette in rete.",0]],e:"Le chiamate solo vocali erano il 1G. Il 3G ha portato il web sul telefono."}
];

LEZIONI.push(()=>(
{n:5, rec:"<strong>1G</strong> voce · <strong>2G</strong> SMS · <strong>3G</strong> web · <strong>4G</strong> streaming · <strong>5G</strong> latenza quasi zero e tantissimi dispositivi connessi. Lo smartphone raccoglie dati con i sensori, li elabora con le app e li trasmette in rete.", t:"Telefonia mobile", d:"Le generazioni da 1G a 5G e lo smartphone come computer tascabile.", s:[
 {k:"Lezione 5", t:"Cinque generazioni di reti mobili", h:`
  <p>Ogni generazione, indicata dalla lettera <strong>G</strong>, ha introdotto nuove possibilità.</p>
  <div class="gens">
   <div class="gen step" style="--h:1"><div class="box"><span class="era">anni '80</span><h3>Analogico</h3>Solo chiamate vocali.</div><div class="bar">1G</div></div>
   <div class="gen step" style="--h:2"><div class="box"><span class="era">anni '90 · GSM</span><h3>Digitale</h3>Nascono gli SMS.</div><div class="bar">2G</div></div>
   <div class="gen step" style="--h:3"><div class="box"><span class="era">anni 2000</span><h3>Internet</h3>Navigazione web in mobilità.</div><div class="bar">3G</div></div>
   <div class="gen step" style="--h:4"><div class="box"><span class="era">anni 2010 · LTE</span><h3>Alta velocità</h3>Streaming HD, social, app in tempo reale.</div><div class="bar">4G</div></div>
   <div class="gen step" style="--h:5"><div class="box"><span class="era">dal 2019</span><h3>Velocità estreme</h3>Latenza quasi zero e tantissimi dispositivi connessi.</div><div class="bar">5G</div></div>
  </div>`},
 {k:"Lezione 5 · Il 5G", t:"Cosa cambia con il 5G", h:`
  <div class="def"><strong>Latenza</strong> = il tempo di risposta della rete: quanto passa tra l'invio di un comando e la risposta.</div>
  <div class="cols">
   <div class="box step"><span class="label">Velocità estreme</span><h3>Download e streaming</h3><p class="muted">quasi istantanei</p></div>
   <div class="box step"><span class="label">Latenza quasi zero</span><h3>Auto connesse</h3><p class="muted">ricevono all'istante gli avvisi da altri veicoli e dalla strada</p></div>
   <div class="box step"><span class="label">Tantissimi dispositivi insieme</span><h3>Internet delle Cose</h3><p class="muted">città intelligenti, domotica, sensori collegati tutti insieme</p></div>
  </div>`},
 {k:"Lezione 5", t:"Lo smartphone è un computer tascabile", h:`
  <p class="lead">Non è più un semplice telefono, ma un computer <strong>ad uso generale</strong> (<em>general purpose</em>).</p>
  <div class="sensors" style="margin-top:.6em">
   <div class="box step"><span class="label">Sensore</span><h3>GPS</h3><p class="muted">la posizione</p></div>
   <div class="box step"><span class="label">Sensore</span><h3>NFC</h3><p class="muted">i pagamenti</p></div>
   <div class="box step"><span class="label">Sensore</span><h3>Fotocamera</h3><p class="muted">immagini e QR code</p></div>
   <div class="box step"><span class="label">Sensore</span><h3>Accelerometro</h3><p class="muted">movimento e orientamento</p></div>
  </div>
  <div class="flow3">
   <div class="box step"><span class="label">1</span><h3>Raccoglie</h3><p class="muted">dati dall'ambiente</p></div>
   <div class="box step"><span class="label">2</span><h3>Elabora</h3><p class="muted">tramite le app</p></div>
   <div class="box step"><span class="label">3</span><h3>Trasmette</h3><p class="muted">in rete</p></div>
  </div>
  <p class="step" style="margin-top:.8em">È l'esempio perfetto di <span class="hl">dispositivo ICT</span> che usiamo ogni giorno. Ritroviamo input, elaborazione, memorizzazione e output della Lezione 1.</p>`}
]}
));
