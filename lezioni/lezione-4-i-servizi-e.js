/*
  Lezione 4 · I servizi «e-»
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[4] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[4]=[
 {q:"Il prefisso <strong>«e-»</strong> sta per:",o:["electronic","europeo","easy"],a:0,e:"Indica un'attività tradizionale svolta con strumenti elettronici e internet."},
 {m:true,q:"Collega ogni situazione al servizio corretto.",cats:["e-commerce","e-banking","e-government","e-learning","e-health"],items:[["Fai un bonifico dall'app della banca",1],["Scarichi un certificato di residenza dal sito del Comune",2],["Prenoti un pacchetto vacanza su un portale",0],["Segui un corso con videolezioni online",3],["Consulti online il referto delle analisi",4]],e:"Banca → e-banking, pubblica amministrazione → e-government, acquisti → e-commerce, studio → e-learning, salute → e-health."},
 {q:"Lo <strong>smart-working</strong> è particolarmente utile quando:",o:["Il lavoratore ha una mobilità limitata, per esempio durante una pandemia o se deve accudire familiari.","Il lavoro richiede di spostare oggetti fisici.","L'azienda non ha computer."],a:0,e:"Il risultato del lavoro si invia in forma digitale, quindi si può lavorare a distanza."},
 {q:"Il <strong>televoto</strong> indica:",o:["Il voto cartaceo spedito per posta.","Una preferenza espressa tramite telefono o app, per esempio nei programmi TV o nei sondaggi.","Il voto dei parlamentari in aula."],a:1,e:"È tipico dei programmi televisivi e dei sondaggi."},
 {q:"Quale è un <strong>rischio</strong> del voto elettronico?",o:["La lentezza nel conteggio dei voti.","La sicurezza informatica e la segretezza del voto.","Il costo della carta."],a:1,e:"Velocità e comodità sono vantaggi. I rischi sono sicurezza, segretezza e digital divide."},
 {q:"Che cos'è il <strong>digital divide</strong>?",o:["Il divario tra chi ha accesso alle tecnologie digitali e sa usarle e chi no.","La divisione di un file in più parti.","La differenza tra hardware e software."],a:0,e:"Chi non ha accesso o competenze digitali rischia di restare escluso dai servizi online."}
];

LEZIONI.push(()=>{
const SVC = [
 ["e-commerce","Il commercio elettronico: acquisto e vendita di beni e servizi tramite internet.",["Amazon","pacchetto vacanza su un portale turistico"],"Vado in negozio o in agenzia","Compro e prenoto online"],
 ["e-banking","Le operazioni bancarie effettuate tramite internet: con l'home banking di una banca tradizionale o con una banca totalmente online (banca digitale).",["bonifici","pagamenti","controllo del saldo"],"Faccio la fila allo sportello","Opero dall'app o dal sito della banca"],
 ["e-government","I servizi che la pubblica amministrazione offre ai cittadini attraverso internet.",["certificati anagrafici online","dichiarazione dei redditi telematica"],"Vado all'ufficio comunale","Scarico il certificato da casa"],
 ["e-learning","Le tecniche di apprendimento basate sull'uso di strumenti elettronici e di internet.",["corsi online","videolezioni","piattaforme didattiche"],"Seguo solo in aula","Imparo anche online, quando voglio"],
 ["smart-working","Il telelavoro: il risultato del lavoro viene inviato in forma digitale, così si può lavorare da casa o comunque a distanza.",["mobilità limitata","pandemia","chi accudisce familiari"],"Devo essere in ufficio","Lavoro da remoto e invio il lavoro in digitale"],
 ["e-vote / televoto","Esprimere il proprio voto con dispositivi elettronici o internet, invece della scheda di carta. Il televoto è la preferenza data tramite telefono o app.",["programmi televisivi","sondaggi","elezioni (solo in alcuni Paesi)"],"Scheda cartacea nell'urna","Voto da un dispositivo elettronico"],
 ["e-health","I servizi sanitari erogati con le tecnologie digitali.",["prenotazione online di visite ed esami","referto digitale","fascicolo sanitario elettronico","telemedicina"],"Ritiro il referto allo sportello","Lo consulto online; posso fare una visita in videochiamata"]
];
SVC.push(...SVC.splice(SVC.findIndex(s=>s[0]==="smart-working"),1));
return (
{n:4, rec:"Il prefisso <strong>e-</strong> indica un'attività tradizionale svolta con strumenti elettronici e internet: e-commerce, e-banking, e-government, e-learning, smart-working, e-vote, e-health.", t:"I servizi «e-»", d:"e-commerce, e-banking, e-government, e-learning, smart-working, e-vote, e-health.", s:[
 {k:"Lezione 4", t:"Il prefisso «e-»", h:`
  <div class="build"><span class="big-tok" style="color:var(--accent)">e-</span><span class="plus">=</span><span class="ctx">electronic</span></div>
  <p class="lead" style="margin-top:.8em">Indica un'<span class="hl">attività tradizionale</span> svolta con strumenti elettronici e internet.</p>
  <div class="svcgrid" style="margin-top:.8em">${[...SVC.filter(s=>s[0]!=="smart-working"),...SVC.filter(s=>s[0]==="smart-working")].map(s=>`<div class="box step"${s[0]==="smart-working"?' style="border:2px solid var(--bad)"':""}>${s[0]}</div>`).join("")}</div>`},
 ...SVC.map((s,i)=>({k:"Lezione 4 · Servizio "+(i+1)+" di "+SVC.length, t:s[0], h:`
  <div class="svc">
   <div><div class="def">${s[1]}</div><span class="label">Esempi</span><div class="chips">${s[2].map(c=>`<span class="chip">${c}</span>`).join("")}</div></div>
   <div class="swap"><div class="box step"><span class="label">Prima</span>${s[3]}</div><div class="arrow step">↓</div><div class="box step"><span class="label" style="color:var(--accent)">Con le ICT</span><strong>${s[4]}</strong></div></div>
  </div>`})),
 {k:"Lezione 4 · Discussione", t:"Il voto elettronico: sì o no?", h:`
  <p>Il voto elettronico per le elezioni politiche è usato solo in alcuni Paesi ed è oggetto di dibattito.</p>
  <div class="pc">
   <div class="box pro step"><span class="label">Vantaggi</span><ul class="clean"><li>Velocità nel conteggio</li><li>Comodità per chi vota</li></ul></div>
   <div class="box con step"><span class="label">Rischi</span><ul class="clean"><li>Sicurezza informatica</li><li>Segretezza del voto</li><li><strong>Digital divide</strong>: non tutti hanno accesso o competenze digitali</li></ul></div>
  </div>`},
 {k:"Lezione 4 · In sintesi", t:"Lo scopo comune", h:`
  <div class="def">Tutti i servizi «e-» hanno lo stesso obiettivo: <strong>semplificare la vita delle persone</strong> e rendere <strong>più comodo l'accesso ai servizi</strong>, portandoli su internet.</div>
  <div class="chips step">${SVC.map(s=>`<span class="chip">${s[0]}</span>`).join("")}</div>`}
]}
);});
