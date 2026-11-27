/*
  Lezione 3 · Campi di applicazione delle ICT
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[3] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[3]=[
 {q:"Cosa significa la sigla <strong>ICT</strong>?",o:["Information and Communication Technology","Internet Computer Technology","Informatica e Computer Telematici"],a:0,e:"Tecnologie dell'informazione e della comunicazione."},
 {q:"Le ICT riguardano:",o:["Solo il computer.","Tutto l'insieme di dispositivi e reti che permette all'informazione di viaggiare.","Solo internet."],a:1,e:"Dallo smartphone al satellite, dalla fibra ottica al server: è un intero ecosistema."},
 {m:true,q:"Collega ogni esempio al campo di applicazione delle ICT.",cats:["Istruzione","Sanità","Industria","Trasporti","Turismo"],items:[["Registro elettronico",0],["Telemedicina",1],["Robot in una catena di montaggio",2],["Biglietto elettronico del treno",3],["Check-in digitale in hotel",4]],e:"Ogni settore usa le ICT in modo diverso, ma tutti per archiviare, elaborare e trasmettere informazioni."},
 {m:true,q:"In quale fase del viaggio entra in gioco questa tecnologia?",cats:["Prima di partire","In movimento","A destinazione","Durante e dopo"],items:[["Confronto i prezzi dei voli su Skyscanner",0],["Google Maps mi guida fino all'hotel",1],["Apro la camera con lo smartphone via Bluetooth",2],["Inquadro un QR code in un sito archeologico",2],["Le foto si salvano in automatico su Google Foto",3]],e:"Le ICT accompagnano il viaggiatore in ogni fase: è una catena digitale continua."},
 {q:"Una serratura intelligente che apre la camera con il Bluetooth dello smartphone è un esempio di:",o:["Realtà aumentata","IoT (Internet delle Cose)","Cloud storage"],a:1,e:"Un oggetto (la serratura) collegato in rete che dialoga con lo smartphone: è IoT."},
 {q:"TripAdvisor ti suggerisce ristoranti vicini in base a dove sei e a cosa ti piace. Si tratta di:",o:["Un algoritmo di raccomandazione","Un digital wallet","Una rete 4G"],a:0,e:"L'algoritmo usa i dati su posizione e gusti per proporre suggerimenti personalizzati."}
];

LEZIONI.push(()=>(
{n:3, rec:"<strong>ICT</strong> = dispositivi e reti per archiviare, elaborare e trasmettere informazioni. In un viaggio formano una catena digitale continua.", t:"Campi di applicazione delle ICT", d:"Cosa sono le ICT, dove si usano e quali intervengono in un semplice viaggio.", s:[
 {k:"Lezione 3", t:"ICT", h:`
  <div class="acro"><span>Information</span><span>and</span><span>Communication</span><span>Technology</span></div>
  <div class="def">L'insieme delle <strong>tecnologie dell'informazione e della comunicazione</strong>: usa il computer, altri dispositivi elettronici e le reti a essi collegate per…</div>
  <div class="cols"><div class="box step"><h3>archiviare</h3></div><div class="box step"><h3>elaborare</h3></div><div class="box step"><h3>trasmettere</h3></div></div>
  <p class="muted" style="margin-top:.6em">…informazioni.</p>`},
 {k:"Lezione 3", t:"Non solo il computer", h:`
  <p class="lead">Le ICT sono tutto l'ecosistema di dispositivi e reti che permette a un'informazione di <span class="hl">viaggiare</span>.</p>
  <div class="net" style="margin-top:1em">
   <span class="node step">Smartphone</span><span class="link step"></span>
   <span class="node step">Satellite</span><span class="link step"></span>
   <span class="node step">Cavo in fibra ottica</span><span class="link step"></span>
   <span class="node step">Server aziendale</span>
  </div>`},
 {k:"Lezione 3", t:"I principali campi di applicazione", h:`
  <div class="fields">
   <div class="field step"><h3>Pubblica amministrazione</h3><p>servizi digitali ai cittadini</p></div>
   <div class="field step"><h3>Sanità</h3><p>cartelle cliniche digitali, telemedicina</p></div>
   <div class="field step"><h3>Istruzione</h3><p>registro elettronico, piattaforme di e-learning</p></div>
   <div class="field step"><h3>Commercio</h3><p>e-commerce, marketing digitale</p></div>
   <div class="field step"><h3>Industria</h3><p>automazione, robotica, gestione della produzione</p></div>
   <div class="field step"><h3>Trasporti</h3><p>biglietteria elettronica, prenotazioni, GPS</p></div>
   <div class="field ours step"><span class="label">Il nostro settore</span><h3>Turismo</h3><p>portali di prenotazione, recensioni online, check-in digitale, realtà aumentata nei siti culturali</p></div>
  </div>`},
 {k:"Lezione 3 · Domanda alla classe", t:"Quali ICT intervengono in un semplice viaggio?", h:`
  <div class="ask">Prima di andare avanti: proviamo a elencarle insieme</div>
  <p>Le ICT non sono strumenti isolati, ma una <span class="hl">catena digitale continua</span> che accompagna il viaggiatore dal divano di casa fino al rientro.</p>
  <div class="trip">
   <div class="box step"><span class="label">Fase 1</span><h3>Prima di partire</h3><p class="muted">Pianificazione e prenotazione</p></div>
   <div class="box step"><span class="label">Fase 2</span><h3>In movimento</h3><p class="muted">Trasporto e logistica</p></div>
   <div class="box step"><span class="label">Fase 3</span><h3>A destinazione</h3><p class="muted">Soggiorno ed esperienze</p></div>
   <div class="box step"><span class="label">Fase 4</span><h3>Durante e dopo</h3><p class="muted">Condivisione e memoria</p></div>
  </div>`},
 {k:"Lezione 3 · Il viaggio", t:"Prima di partire", h:`
  <div class="phase"><i class="cur">1 PRIMA</i><i>2 MOVIMENTO</i><i>3 DESTINAZIONE</i><i>4 DOPO</i></div>
  <div class="items">
   <div class="item step"><h3>Motori di ricerca e OTA (Online Travel Agencies)</h3><p>Piattaforme come Skyscanner o Booking interrogano enormi database per confrontare prezzi e disponibilità di voli e hotel in tempo reale.</p></div>
   <div class="item step"><h3>Sistemi di pagamento digitale</h3><p>Paghiamo il viaggio online, con carta o app.</p></div>
   <div class="item step"><h3>Digital wallet e cloud</h3><p>L'e-ticket con QR code viene generato e conservato sui server della compagnia (cloud) e salvato nel portafoglio digitale dello smartphone.</p></div>
  </div>`},
 {k:"Lezione 3 · Il viaggio", t:"In movimento", h:`
  <div class="phase"><i>1 PRIMA</i><i class="cur">2 MOVIMENTO</i><i>3 DESTINAZIONE</i><i>4 DOPO</i></div>
  <div class="items">
   <div class="item step"><h3>Geolocalizzazione e satelliti</h3><p>Il GPS, integrato in mappe digitali come Google Maps, serve per navigare, calcolare i percorsi e seguire il traffico in tempo reale.</p></div>
   <div class="item step"><h3>Infrastrutture di rete</h3><p>Reti cellulari (4G/5G), antenne e router Wi-Fi gestiscono il flusso continuo di dati durante gli spostamenti.</p></div>
  </div>`},
 {k:"Lezione 3 · Il viaggio", t:"A destinazione", h:`
  <div class="phase"><i>1 PRIMA</i><i>2 MOVIMENTO</i><i class="cur">3 DESTINAZIONE</i><i>4 DOPO</i></div>
  <div class="items">
   <div class="item step"><h3>IoT (Internet delle Cose) e smart hospitality</h3><p>Serrature intelligenti che usano il Bluetooth dello smartphone per il check-in e l'accesso automatico alla struttura.</p></div>
   <div class="item step"><h3>Realtà aumentata e codici QR</h3><p>QR code nei siti archeologici aprono audioguide o app di AR che ricostruiscono i monumenti sullo schermo.</p></div>
   <div class="item step"><h3>Algoritmi di raccomandazione</h3><p>TripAdvisor e Google Reviews usano posizione e gusti dell'utente per suggerire ristoranti e attrazioni vicine.</p></div>
  </div>`},
 {k:"Lezione 3 · Il viaggio", t:"Durante e dopo", h:`
  <div class="phase"><i>1 PRIMA</i><i>2 MOVIMENTO</i><i>3 DESTINAZIONE</i><i class="cur">4 DOPO</i></div>
  <div class="items">
   <div class="item step"><h3>Social network</h3><p>Per trasmettere e condividere foto e video.</p></div>
   <div class="item step"><h3>Cloud storage</h3><p>Google Foto e iCloud sincronizzano e fanno il backup automatico delle foto su server remoti, per conservarle nel tempo.</p></div>
  </div>`}
]}
));
