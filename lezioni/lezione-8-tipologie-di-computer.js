/*
  Lezione 8 · Tipologie di computer
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[8] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[8]=[
 {q:"Il <strong>computer di bordo di un aereo</strong> che gestisce il pilota automatico è un dispositivo:",o:["General purpose","Special purpose","Un software di sistema"],a:1,e:"Svolge un solo compito specifico e non può essere usato per fare altro."},
 {q:"Cosa rende uno <strong>smartphone</strong> un computer general purpose?",o:["Il fatto che sia piccolo e tascabile","Il fatto che abbia una batteria ricaricabile","La capacità di svolgere funzioni diverse (navigare, fotografare, calcolare) in base alle app installate"],a:2,e:"Conta la flessibilità: la funzione cambia a seconda del software installato."},
 {q:"Quale tra i seguenti <strong>NON</strong> è un computer special purpose?",o:["Una centralina elettronica dell'auto","Un tablet su cui si installano i giochi","Lo sportello automatico Bancomat"],a:1,e:"Il tablet cambia funzione in base alle app installate: è general purpose."},
 {m:true,q:"Associa il dispositivo alla categoria corretta.",cats:["Special purpose","General purpose"],items:[["Sportello Bancomat",0],["Laptop di un tour operator",1],["PC fisso della reception di un hotel",1],["Smartphone con app per il check-in",1],["Navigatore GPS dedicato montato sull'auto",0],["Lettore di badge che apre le porte delle camere",0]],e:"Bancomat, navigatore dedicato e lettore di badge fanno una sola cosa: special purpose. Laptop, PC fisso e smartphone cambiano funzione con i programmi installati: general purpose."},
 {m:true,q:"Che tipo di computer è?",cats:["Desktop","Laptop","Tablet","Smartphone"],items:[["Case, monitor, tastiera e mouse separati",0],["Schermo, tastiera, touchpad e batteria in un unico blocco",1],["Schermo touch grande che non sta in tasca, ideale per leggere e guardare contenuti",2],["Sta in tasca e con le app diventa navigatore o fotocamera",3]],e:"Sono tutti general purpose: cambia la forma e il modo di usarli."},
 {q:"Il macchinario per l'<strong>elettrocardiogramma</strong> è un computer:",o:["Special purpose","General purpose","Desktop"],a:0,e:"Svolge un solo compito specifico."},
 {m:true,q:"Vero o falso?",cats:VF,items:[["Su un computer special purpose si può installare qualsiasi app.",1],["La funzione di un computer general purpose dipende dal software installato.",0],["La centralina elettronica dell'auto è special purpose.",0]],e:"Un computer special purpose è costruito per un solo compito e non si può usare per altro."}
];

LEZIONI.push(()=>(
{n:8, t:"Tipologie di computer", d:"General purpose e special purpose, desktop, laptop, tablet e smartphone. Con quiz.", rec:"<strong>General purpose</strong>: la funzione cambia con il software (PC, laptop, tablet, smartphone). <strong>Special purpose</strong>: un solo compito (Bancomat, centralina dell'auto, computer di bordo).", s:[
 {k:"Lezione 8", t:"General purpose o special purpose?", h:`
  <p>I computer non sono tutti uguali: si dividono in base alla loro <span class="hl">flessibilità</span>.</p>
  <div class="pc">
   <div class="box step" style="border-top:6px solid var(--accent)"><span class="label" style="color:var(--accent)">1 macchina · tanti compiti</span><h3>General purpose <span class="muted" style="font-weight:500">(ad uso generale)</span></h3><p>Progettati per compiti molti e diversi. La funzione cambia completamente a seconda del <strong>software</strong> installato.</p><div class="chips"><span class="chip">PC fisso</span><span class="chip">laptop</span><span class="chip">tablet</span><span class="chip">smartphone</span></div></div>
   <div class="box step" style="border-top:6px solid var(--signal)"><span class="label" style="color:var(--signal)">1 macchina · 1 compito</span><h3>Special purpose <span class="muted" style="font-weight:500">(ad uso specifico)</span></h3><p>Progettati per <strong>un solo compito</strong>. Non possono essere usati per fare altro.</p><div class="chips"><span class="chip">Bancomat (ATM)</span><span class="chip">centralina dell'auto</span><span class="chip">computer di bordo di un aereo</span><span class="chip">elettrocardiografo</span></div></div>
  </div>`},
 {k:"Lezione 8", t:"Personal computer e dispositivi mobili", h:`
  <p>I computer general purpose che usiamo ogni giorno per studiare, lavorare o svagarci.</p>
  <div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,12em),1fr))">
   <div class="box step"><span class="label">Desktop</span><h3>Computer fisso</h3><p>Componenti separati (case, monitor, tastiera, mouse), fermi su una scrivania.</p></div>
   <div class="box step"><span class="label">Laptop / Notebook</span><h3>Portatile</h3><p>Schermo, tastiera, touchpad e batteria in un unico blocco trasportabile.</p></div>
   <div class="box step"><span class="label">Tablet</span><h3>Tablet</h3><p>Compatto, con schermo touch, ideale per consultare contenuti in fretta.</p></div>
   <div class="box step" style="border:2px solid var(--accent)"><span class="label">Smartphone</span><h3>Computer tascabile</h3><p>Con le app diventa all'occorrenza:</p><div class="chips"><span class="chip">navigatore GPS</span><span class="chip">calcolatrice</span><span class="chip">fotocamera</span><span class="chip">prenotazione hotel</span></div></div>
  </div>`},
 ...quizSlides(8), resultSlide(8)
]}
));
