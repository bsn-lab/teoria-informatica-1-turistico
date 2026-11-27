/*
  Lezione 2 · Dato e informazione
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[2] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[2]=[
 {q:"Cos'è un <strong>dato</strong> in ambito informatico?",o:["Un insieme di grafici e tabelle pronti per prendere una decisione.","Un elemento grezzo (numero, parola, simbolo) privo di contesto e di significato autonomo.","Una notizia pubblicata su un giornale o un sito d'informazione.","Un'opinione fornita da un cliente su un servizio turistico."],a:1,e:"Il dato è grezzo: preso da solo non ha ancora un significato compiuto."},
 {q:"Come si definisce un'<strong>informazione</strong>?",o:["Il risultato dell'elaborazione e della contestualizzazione di uno o più dati.","Qualsiasi numero memorizzato all'interno del computer.","L'insieme dei componenti fisici (hardware) di una postazione di lavoro.","Un dato a cui è stato cancellato il valore numerico."],a:0,e:"L'informazione nasce quando elaboriamo i dati e li mettiamo in un contesto."},
 {q:"In un'agenzia di viaggi, l'elemento isolato <span class=\"tok\">\"120\"</span> è:",o:["Un'informazione completa sul prezzo di una camera.","La conoscenza necessaria per effettuare una prenotazione.","Un dato grezzo, perché non ne conosciamo il contesto.","Un'elaborazione automatica del sistema gestionale."],a:2,e:"120 cosa? Euro, camere, chilometri? Senza contesto resta un dato."},
 {q:"Quale tra le seguenti opzioni rappresenta un'<strong>informazione</strong>?",o:["<span class=\"tok\">\"Roma, Agosto, 42\"</span>","<span class=\"tok\">\"42°C\"</span>","<span class=\"tok\">\"La temperatura massima registrata a Roma il 10 agosto è stata di 42°C.\"</span>","<span class=\"tok\">\"Agosto\"</span>"],a:2,e:"Solo la frase completa collega luogo, data e misura e ha un significato."},
 {q:"Qual è la <strong>sequenza corretta</strong> nella catena di valore dell'informazione?",o:["Conoscenza → Informazione → Elaborazione → Dati","Dati → Elaborazione → Informazione → Conoscenza","Informazione → Dati → Conoscenza → Decisione","Elaborazione → Dati → Conoscenza → Informazione"],a:1,e:"Si parte dai dati grezzi, li si elabora, si ottiene informazione che diventa conoscenza."},
 {q:"Nello schema di trasformazione, cosa rappresenta la <strong>Conoscenza</strong>?",o:["L'insieme dei file salvati nel disco rigido di un server.","L'informazione interiorizzata dalla persona e utilizzata per agire o prendere decisioni.","Il linguaggio di programmazione usato per creare un software.","Il cavo di rete che collega i computer tra loro."],a:1,e:"La conoscenza sta nella persona: è l'informazione capita e usata per agire."},
 {q:"Un hotel rileva che <em>«Il 90% delle recensioni segnala una connessione Wi-Fi troppo lenta»</em>. Quale azione rappresenta il livello della <strong>Conoscenza</strong>?",o:["Leggere il numero \"90%\" su un foglio di carta.","Decidere di investire nel potenziamento della rete Wi-Fi per migliorare il servizio.","Salvare le recensioni nella cartella dei download.","Ignorare la segnalazione perché non contiene numeri."],a:1,e:"Conoscenza significa usare l'informazione per decidere e agire."},
 {q:"Qual è il ruolo principale delle tecnologie <strong>ICT</strong> (<em>Information and Communications Technology</em>)?",o:["Sostituire completamente l'essere umano nelle decisioni strategiche.","Raccogliere, memorizzare ed elaborare grandi volumi di dati per produrre informazioni utili in modo rapido.","Generare dati casuali senza alcun valore aziendale.","Impedire la trasmissione delle informazioni tra gli utenti."],a:1,e:"Le ICT trattano molti dati in poco tempo. La decisione resta alle persone."},
 {q:"Sul gestionale di un hotel leggi <span class=\"tok\">\"Camera 204 - Libera - Sanificata\"</span>. Ti trovi di fronte a:",o:["Tre dati del tutto slegati e inutilizzabili.","Un'informazione utile che permette alla reception di assegnare subito la stanza a un nuovo cliente.","Un algoritmo di intelligenza artificiale avanzato.","Un dato grezzo che richiede una calcolatrice per essere compreso."],a:1,e:"Letti insieme e nel contesto della reception, i tre dati diventano un'informazione utilizzabile."},
 {q:"In cosa consiste la fase di <strong>«elaborazione»</strong>?",o:["Nel cancellare tutti i dati più vecchi di un anno.","Nell'insieme di operazioni (confronto, calcolo, organizzazione, contestualizzazione) che trasformano i dati grezzi in informazione.","Nella stampa su carta di un report finale.","Nell'acquisto di un nuovo computer per l'azienda."],a:1,e:"Elaborare = confrontare, calcolare, organizzare, contestualizzare."},
 {m:true,q:"Dato o informazione?",cats:["Dato","Informazione"],items:[["<span class=\"tok\">15</span>",0],["Il volo per Parigi parte alle 15:00 dal gate B12.",1],["<span class=\"tok\">Gate B12</span>",0],["Camera singola, 80 € a notte, colazione inclusa.",1]],e:"Gli elementi isolati sono dati. Quando sono messi in un contesto e hanno un significato utile diventano informazione."},
 {q:"Un hotel trasforma 300 recensioni in un grafico della soddisfazione dei clienti mese per mese. Cosa sta facendo?",o:["Sta raccogliendo dati grezzi.","Sta elaborando i dati per ottenere informazione.","Sta prendendo una decisione."],a:1,e:"Organizzare e calcolare i dati per renderli leggibili è elaborazione: il grafico è informazione."},
 {q:"Quale esempio rappresenta la <strong>conoscenza</strong>?",o:["<span class=\"tok\">38</span>","«A novembre sono state annullate 38 prenotazioni.»","Il direttore decide di offrire la cancellazione gratuita per ridurre gli annullamenti."],a:2,e:"Il numero è un dato, la frase è un'informazione, la decisione basata sull'informazione è conoscenza."}
];

LEZIONI.push(()=>(
{n:2, rec:"<strong>Dati → Elaborazione → Informazione → Conoscenza.</strong> Un dato senza contesto non dice nulla: diventa informazione quando lo elaboriamo, e conoscenza quando lo usiamo per decidere.", t:"Dato e informazione", d:"La differenza tra dato, informazione e conoscenza. Con 10 esercizi interattivi.", s:[
 {k:"Lezione 2", t:"Dato e informazione sono sinonimi?", h:`
  <p class="lead">Nel linguaggio comune li usiamo spesso come sinonimi.</p>
  <p class="lead step">In informatica <span class="hl">no</span>: hanno un significato preciso e distinto.</p>
  <div class="build step" style="margin-top:.6em"><span class="big-tok">DATO</span><span class="plus">≠</span><span class="big-tok" style="border-color:var(--ok)">INFORMAZIONE</span></div>`},
 {k:"Lezione 2 · Definizioni", t:"Due concetti diversi", h:`
  <div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,16em),1fr))">
   <div class="box"><span class="label">Dato</span><p>Un <strong>elemento grezzo</strong> (un numero, una parola, un simbolo, un'immagine) che rappresenta un fatto ma che, preso da solo, <span class="hl">non ha ancora un significato compiuto</span> per chi lo osserva.</p><div class="chips"><span class="tok">4.5</span><span class="tok">120</span><span class="tok">Agosto</span></div></div>
   <div class="box step" style="border:2px solid var(--ok)"><span class="label" style="color:var(--ok)">Informazione</span><p>Il risultato dell'<strong>elaborazione e interpretazione</strong> di uno o più dati: acquisisce un <span class="hl">significato utile</span> per chi la riceve e può essere usata per <strong>prendere una decisione</strong>.</p></div>
  </div>`},
 {k:"Lezione 2 · Esempio", t:"Dal dato all'informazione", h:`
  <div class="build">
   <span class="big-tok">4.5</span>
   <span class="plus step">+</span><span class="ctx step">stelle su 5</span>
   <span class="plus step">+</span><span class="ctx step">recensioni di un hotel a Roma</span>
  </div>
  <div class="result step"><span class="label">Informazione</span><strong>L'hotel X ha una valutazione di 4,5 stelle su 5.</strong></div>
  <p class="step" style="margin-top:.8em">Un potenziale cliente può usarla per <span class="hl">decidere se prenotare</span>.</p>`},
 {k:"Lezione 2 · Schema", t:"La catena del valore dell'informazione", h:`
  <div class="chain">
   <div class="box step"><h3><span class="n">1</span>Dati</h3><p>Elementi grezzi, senza contesto.</p></div>
   <div class="box step"><h3><span class="n">2</span>Elaborazione</h3><p>Operazioni che trasformano i dati:</p><div class="chips"><span class="chip">confronto</span><span class="chip">calcolo</span><span class="chip">organizzazione</span><span class="chip">contestualizzazione</span></div></div>
   <div class="box step"><h3><span class="n">3</span>Informazione</h3><p>Dati con un significato utile.</p></div>
   <div class="box step"><h3><span class="n">4</span>Conoscenza</h3><p>Informazione <strong>interiorizzata</strong> da una persona e usata per agire o decidere.</p></div>
  </div>`},
 {k:"Lezione 2 · Esempio in agenzia viaggi", t:"La catena al lavoro", h:`
  <div class="chain">
   <div class="box step"><h3><span class="n">1</span>Dati</h3><p>Le date di prenotazione di 500 clienti.</p></div>
   <div class="box step"><h3><span class="n">2</span>Elaborazione</h3><p>Il gestionale le raggruppa per mese e calcola le percentuali.</p></div>
   <div class="box step"><h3><span class="n">3</span>Informazione</h3><p>«Il 60% dei clienti prenota le vacanze estive entro marzo.»</p></div>
   <div class="box step"><h3><span class="n">4</span>Conoscenza</h3><p>L'agenzia decide di lanciare le offerte estive a febbraio.</p></div>
  </div>
  <p class="muted step" style="margin-top:.9em">Le <strong>ICT</strong> rendono veloce il passo 2 anche con grandi quantità di dati. La decisione finale resta alle persone.</p>`},
 {k:"Lezione 2 · Esercizi", t:"Mettiamoci alla prova", h:`
  <p class="lead">${QZ[2].length} esercizi: domande a risposta multipla e da collegare.</p>
  <ul class="clean"><li>La classe vota, poi clicca la risposta scelta (o premi <kbd>A</kbd>–<kbd>D</kbd>). Negli esercizi da collegare si sceglie la categoria per ogni riga.</li><li>Verde = corretta, rosso = sbagliata.</li><li>«Mostra risposta» rivela la soluzione con la spiegazione.</li></ul>`},
 ...quizSlides(2), resultSlide(2)
]}
));
