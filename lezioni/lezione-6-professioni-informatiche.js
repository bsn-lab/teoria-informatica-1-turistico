/*
  Lezione 6 · Professioni informatiche
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[6] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[6]=[
 {m:true,q:"Chi se ne occupa?",cats:["Programmatore","Tecnico hardware","Esperto di Cybersecurity","Social Media Manager"],items:[["Sostituisce il disco rotto del PC della reception",1],["Scrive il codice della nuova app dell'hotel",0],["Blocca un accesso non autorizzato ai dati dei clienti",2],["Pubblica le foto della spiaggia e risponde ai commenti su Instagram",3]],e:"Parti fisiche → tecnico hardware, codice → programmatore, protezione dei dati → cybersecurity, social → social media manager."},
 {q:"Chi studia i processi di un'azienda per progettare le soluzioni informatiche più adatte?",o:["Analista di sistemi","Tecnico hardware","Web Designer"],a:0,e:"L'analista parte da come lavora l'azienda per scegliere e integrare le soluzioni."},
 {q:"Un tour operator vuole capire quali destinazioni vendono di più per decidere le tariffe. Chi serve?",o:["Data Analyst","Sistemista","Tecnico hardware"],a:0,e:"Il data analyst trasforma i dati di vendita in informazioni utili alle decisioni."},
 {q:"Chi gestisce e mantiene funzionanti <strong>reti e server</strong>?",o:["Digital Marketing Specialist","Sistemista / Amministratore di rete","Data Scientist"],a:1,e:"Il sistemista si occupa dell'infrastruttura: reti, server, collegamenti."},
 {q:"Il <strong>Web Designer</strong> si occupa di:",o:["Riparare i monitor.","Progettare aspetto, esperienza d'uso e struttura di siti web.","Proteggere la rete dagli attacchi."],a:1,e:"Progetta come appare un sito e quanto è facile da usare."}
];

LEZIONI.push(()=>{
const job=(tag,name,desc,cls)=>`<div class="job step ${cls||""}"><span class="label">${tag}</span><h3>${name}</h3><p>${desc}</p></div>`;
return (
{n:6, rec:"Le professioni ICT spaziano dal codice (programmatore) all'hardware (tecnico), dalle reti (sistemista) ai dati (data analyst), fino a sicurezza e comunicazione digitale.", t:"Professioni informatiche", d:"Le figure del settore ICT e quelle ormai indispensabili nel turismo.", s:[
 {k:"Lezione 6", t:"Lavorare nell'informatica", h:`
  <p class="lead">Il settore ICT offre un ampio ventaglio di professioni, molte delle quali <span class="hl">non esistevano fino a pochi decenni fa</span>.</p>
  <p>Conoscerle aiuta a capire quali competenze digitali chiede oggi il mercato del lavoro.</p>
  <div class="ask step">Quali lavori «digitali» conoscete già?</div>`},
 {k:"Lezione 6 · Professioni 1 di 2", t:"Chi costruisce e fa funzionare i sistemi", h:`<div class="jobs">
  ${job("lavora sul codice","Programmatore / Sviluppatore software","Scrive il codice per realizzare programmi, piattaforme web e app per smartphone.")}
  ${job("lavora sui processi","Analista di sistemi","Studia i processi di un'azienda per progettare e integrare le soluzioni informatiche più adatte.")}
  ${job("lavora su reti e server","Sistemista / Amministratore di rete","Gestisce, ottimizza e fa funzionare reti, server e infrastrutture informatiche.")}
  ${job("lavora sulle parti fisiche","Tecnico hardware","Installa, configura e ripara le componenti fisiche di computer e periferiche.")}
 </div>`},
 {k:"Lezione 6 · Professioni 2 di 2", t:"Chi lavora su web, dati, sicurezza e comunicazione", h:`<div class="jobs">
  ${job("lavora sui siti","Web Designer / Web Developer","Progetta l'aspetto, l'esperienza d'uso e la struttura di siti e portali web.")}
  ${job("lavora sui dati","Data Analyst / Data Scientist","Analizza grandi volumi di dati grezzi per estrarre informazioni utili alle decisioni aziendali.")}
  ${job("lavora sulla sicurezza","Esperto di Cybersecurity","Protegge sistemi, reti e dati riservati da attacchi e accessi non autorizzati.")}
  ${job("lavora sui canali digitali","Digital Marketing Specialist / Social Media Manager","Cura la presenza online, l'immagine dell'azienda e le campagne pubblicitarie digitali.")}
 </div>`},
 {k:"Lezione 6 · Il nostro settore", t:"E nel turismo?", h:`
  <p>Per hotel, tour operator ed enti di promozione del territorio alcune figure sono ormai <span class="hl">indispensabili</span>.</p>
  <div class="jobs">
   ${job("Turismo","Digital Marketing Specialist","Promuove l'hotel o la destinazione sui social e con campagne online.","tour")}
   ${job("Turismo","Web Designer","Progetta il sito e il portale di prenotazione, facile da usare anche da smartphone.","tour")}
   ${job("Turismo","Data Analyst","Analizza i flussi di prenotazione e aiuta a definire le tariffe.","tour")}
  </div>`},
 {k:"Lezione 6 · Gioco", t:"Chi chiamereste?", h:`
  <div class="ask">Leggete la situazione e scegliete la professione giusta</div>
  <div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,15em),1fr))">
   <div class="box"><p>«Sul sito dell'hotel i clienti non trovano il pulsante per prenotare.»</p><p class="ans step">→ Web Designer</p></div>
   <div class="box"><p>«Un attacco informatico ha bloccato l'archivio con i dati dei clienti.»</p><p class="ans step">→ Esperto di Cybersecurity</p></div>
   <div class="box"><p>«Alla reception la rete e il server del gestionale non funzionano.»</p><p class="ans step">→ Sistemista / Amministratore di rete</p></div>
   <div class="box"><p>«Vogliamo capire in quali mesi conviene alzare o abbassare i prezzi.»</p><p class="ans step">→ Data Analyst</p></div>
  </div>`}
]}
);});
