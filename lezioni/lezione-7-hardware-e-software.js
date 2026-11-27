/*
  Lezione 7 · Hardware e software
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[7] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[7]=[
 {q:"Come si definisce la <strong>tastiera</strong> del computer?",o:["Software di input","Hardware (periferica)","Applicazione di sistema"],a:1,e:"La tastiera si tocca con mano: è hardware, e in particolare una periferica."},
 {q:"Cos'è <strong>WhatsApp</strong> installato sul tuo smartphone?",o:["Hardware","Software (applicazione)","Una periferica"],a:1,e:"È un insieme di istruzioni che fa lavorare lo smartphone: è software, un'applicazione."},
 {q:"Se confronti il computer a un corpo umano, il <strong>software</strong> rappresenta:",o:["Le braccia e le gambe","Il cervello e i pensieri","I vestiti"],a:1,e:"L'hardware è il corpo, il software è la mente: idee, pensieri e istruzioni."},
 {m:true,q:"Collega ciascun elemento alla categoria corretta.",cats:["Hardware","Software"],items:[["Monitor",0],["Spotify",1],["Stampante",0],["Videogioco FIFA / EA Sports FC",1]],e:"Monitor e stampante si toccano: sono hardware. Spotify e il videogioco sono programmi: sono software."},
 {m:true,q:"Vero o falso?",cats:VF,items:[["Il processore è hardware.",0],["Un browser è hardware.",1],["Il mouse è una periferica.",0],["Un computer senza software sa comunque fare tutto.",1]],e:"Il browser è un programma, quindi software. Senza software l'hardware è un guscio vuoto."},
 {q:"Quale di questi <strong>NON</strong> è software?",o:["Il browser Chrome","Un videogioco","Le casse audio"],a:2,e:"Le casse si toccano: sono hardware, una periferica di output."},
 {q:"Perché un software non può funzionare da solo?",o:["Perché ha bisogno di un hardware su cui essere eseguito.","Perché è troppo piccolo.","Perché deve essere stampato prima dell'uso."],a:0,e:"Il software sono istruzioni: servono una macchina che le esegua."}
];

LEZIONI.push(()=>(
{n:7, t:"Hardware e software", d:"La parte fisica e la parte logica di un computer. Con quiz.", rec:"<strong>Hardware</strong> = ciò che si tocca (il corpo). <strong>Software</strong> = le istruzioni che lo fanno funzionare (la mente). Uno non funziona senza l'altro.", s:[
 {k:"Lezione 7", t:"Hardware", h:`
  <div class="def">L'insieme di tutte le <strong>componenti fisiche</strong> (elettriche, elettroniche e meccaniche) di un computer o di un dispositivo elettronico.</div>
  <div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,16em),1fr))">
   <div class="box step"><span class="label">Parti interne</span><div class="chips"><span class="chip">processore</span><span class="chip">schede</span></div></div>
   <div class="box step"><span class="label">Periferiche esterne</span><div class="chips"><span class="chip">monitor</span><span class="chip">casse</span><span class="chip">mouse</span><span class="chip">tastiera</span><span class="chip">stampante</span></div></div>
  </div>
  <p class="rule step" style="margin-top:.9em">Regola pratica: <span class="hl">tutto ciò che si può toccare con mano è hardware</span>.</p>`},
 {k:"Lezione 7", t:"Software", h:`
  <div class="def">L'insieme delle <strong>istruzioni e dei programmi</strong> che dicono all'hardware come funzionare per svolgere una determinata attività.</div>
  <span class="label">Esempi</span>
  <div class="cols">
   <div class="box step"><h3>Programmi di scrittura</h3></div>
   <div class="box step"><h3>Lettori di video e musica</h3></div>
   <div class="box step"><h3>Browser per navigare</h3></div>
   <div class="box step"><h3>Videogiochi</h3></div>
  </div>`},
 {k:"Lezione 7 · Analogia", t:"Il computer come un essere umano", h:`
  <div class="pc">
   <div class="box"><span class="label">Hardware</span><h3 style="font-size:1.6em">il corpo</h3><p class="muted">la struttura fisica</p></div>
   <div class="box step" style="border:2px solid var(--accent)"><span class="label" style="color:var(--accent)">Software</span><h3 style="font-size:1.6em">la mente</h3><p class="muted">le idee, i pensieri, le istruzioni</p></div>
  </div>
  <ul class="clean" style="margin-top:1em">
   <li class="step">Un hardware senza software è un <strong>guscio vuoto</strong> che non sa fare nulla.</li>
   <li class="step">Un software non può esistere né funzionare <strong>senza un hardware</strong> su cui essere eseguito.</li>
  </ul>`},
 ...quizSlides(7), resultSlide(7)
]}
));
