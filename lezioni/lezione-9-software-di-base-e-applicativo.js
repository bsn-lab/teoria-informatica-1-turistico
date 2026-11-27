/*
  Lezione 9 · Software di base e applicativo
  Slide ed esercizi della lezione. Il file viene caricato da index.html (non si apre da solo).
  QZ[9] = esercizi: una riga per esercizio; «a» è la risposta giusta (0 = prima opzione).
  LEZIONI.push(...) = le slide: ogni elemento di «s» è una slide (k = etichetta in alto, t = titolo, h = contenuto HTML).
*/
QZ[9]=[
 {q:"Quale tra i seguenti è un <strong>software di sistema</strong>?",o:["Microsoft Word","Sistema operativo Android","Google Chrome"],a:1,e:"Android gestisce l'hardware dello smartphone e fa funzionare le app. Word e Chrome sono applicativi."},
 {q:"Come si definisce un programma il cui <strong>codice sorgente</strong> è aperto, consultabile e modificabile da tutti?",o:["Freeware","Open source","Shareware"],a:1,e:"Open source: il codice è pubblico, chiunque può studiarlo, modificarlo e ridistribuirlo."},
 {q:"Un'app gratuita che mostra <strong>banner pubblicitari</strong> durante l'uso è un esempio di:",o:["Adware","Demo","Software commerciale"],a:0,e:"Adware: gratis per l'utente, finanziato dalla pubblicità mostrata a schermo."},
 {q:"Qual è la differenza principale tra <strong>freeware</strong> e <strong>shareware</strong>?",o:["Il freeware è a pagamento, lo shareware è sempre gratuito.","Il freeware è gratuito senza limiti di tempo; lo shareware è gratuito solo per un periodo di prova.","Lo shareware si usa solo sui computer fisici, il freeware solo sugli smartphone."],a:1,e:"Freeware: gratis per sempre. Shareware: gratis solo per la prova, poi si paga."},
 {m:true,q:"Software di sistema o applicativo?",cats:["Di sistema","Applicativo"],items:[["Windows",0],["Excel",1],["iOS",0],["VLC",1],["Driver della stampante",0],["Photoshop",1]],e:"Sistemi operativi e driver gestiscono la macchina. Gli applicativi servono all'utente per attività concrete."},
 {m:true,q:"Quale licenza è?",cats:["Commerciale","Shareware","Demo","Open source"],items:[["Lo provi gratis per 30 giorni, poi devi pagare",1],["Un gioco gratuito con alcuni livelli bloccati",2],["Paghi per avere il diritto di usarlo",0],["Chiunque può studiarne e modificarne il codice",3]],e:"Prova a tempo → shareware, funzioni bloccate → demo, a pagamento → commerciale, codice aperto → open source."},
 {q:"A cosa serve un <strong>driver</strong>?",o:["A far funzionare una periferica, come la stampante.","A navigare in internet.","A modificare le foto."],a:0,e:"È un software di sistema che permette al sistema operativo di usare una periferica."},
 {q:"<strong>Linux</strong> è:",o:["Un software applicativo","Un sistema operativo desktop","Un videogioco"],a:1,e:"Come Windows e macOS, è un sistema operativo per computer desktop."}
];

LEZIONI.push(()=>(
{n:9, t:"Software di base e applicativo", d:"Software di sistema, software applicativi e licenze d'uso. Con quiz.", rec:"<strong>Software di sistema</strong> (sistema operativo, utility, driver) e <strong>applicativi</strong> (produttività, grafica, intrattenimento). La <strong>licenza</strong> stabilisce come si può usare un programma.", s:[
 {k:"Lezione 9", t:"Due grandi famiglie di software", h:`
  <div class="pc">
   <div class="box step" style="border-top:6px solid var(--accent)"><span class="label" style="color:var(--accent)">di base</span><h3>Software di sistema</h3><p>Controlla il funzionamento dell'hardware e permette l'esecuzione di tutti gli altri programmi.</p><div class="chips"><span class="chip">sistema operativo</span><span class="chip">utility e driver</span></div></div>
   <div class="box step" style="border-top:6px solid var(--signal)"><span class="label" style="color:var(--signal)">per l'utente</span><h3>Software applicativi</h3><p>Programmi per svolgere attività concrete di studio, lavoro o svago.</p><div class="chips"><span class="chip">produttività</span><span class="chip">grafica e multimedialità</span><span class="chip">intrattenimento</span></div></div>
  </div>`},
 {k:"Lezione 9 · Software di sistema", t:"Il sistema operativo fa da ponte", h:`
  <div class="split">
   <div class="stack">
    <div class="layer">Utente</div>
    <div class="layer">Software applicativi</div>
    <div class="layer os">Sistema operativo</div>
    <div class="layer">Hardware · processore, memoria, periferiche</div>
   </div>
   <div>
    <p>Il <strong>sistema operativo (OS)</strong> gestisce le risorse fisiche e collega l'hardware all'utente.</p>
    <div class="cols"><div class="box step"><span class="label">Desktop</span>Windows, macOS, Linux</div><div class="box step"><span class="label">Mobile</span>Android, iOS</div></div>
    <div class="box step" style="margin-top:.7em"><span class="label">Utility e driver</span>Il driver per far funzionare la stampante, il gestore di file e cartelle, le funzioni di sistema come copia e incolla.</div>
   </div>
  </div>`},
 {k:"Lezione 9 · Software applicativi", t:"I programmi che usiamo ogni giorno", h:`
  <div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,14em),1fr))">
   <div class="box step"><span class="label">Produttività</span><ul class="clean"><li>Testi: Word</li><li>Fogli di calcolo: Excel</li><li>Presentazioni: PowerPoint</li><li>Browser: Chrome, Safari, Edge, Firefox</li></ul></div>
   <div class="box step"><span class="label">Grafica e multimedialità</span><ul class="clean"><li>Modifica di foto: Photoshop</li><li>Audio e video: VLC</li></ul></div>
   <div class="box step"><span class="label">Intrattenimento</span><ul class="clean"><li>Videogiochi</li></ul></div>
  </div>`},
 {k:"Lezione 9 · Licenze", t:"Le licenze d'uso", h:`
  <p>La <strong>licenza d'uso</strong> stabilisce le regole con cui un software si può distribuire, usare o modificare.</p>
  <div class="lic">
   <div class="box step"><span class="pill pay">a pagamento</span><h3>Commerciale</h3><p>Si acquista solo il diritto di usarlo, secondo le regole del produttore.</p></div>
   <div class="box step"><span class="pill">gratis · codice chiuso</span><h3>Freeware</h3><p>Gratuito, ma il codice sorgente resta riservato all'autore.</p></div>
   <div class="box step"><span class="pill pay">gratis per un periodo</span><h3>Shareware</h3><p>Gratuito per una prova limitata, poi si paga per continuare.</p></div>
   <div class="box step"><span class="pill pay">funzioni bloccate</span><h3>Demo</h3><p>Versione dimostrativa gratuita, con funzioni o livelli bloccati.</p></div>
   <div class="box step"><span class="pill">gratis · con pubblicità</span><h3>Adware</h3><p>Gratuito, finanziato dagli annunci mostrati durante l'uso.</p></div>
   <div class="box step"><span class="pill open">codice aperto</span><h3>Open source</h3><p>Codice pubblico: chiunque può studiarlo, modificarlo e ridistribuirlo.</p></div>
  </div>
  <p class="muted" style="margin-top:.7em;font-size:.85em"><strong>Codice sorgente</strong> = le istruzioni del programma, così come le scrive il programmatore.</p>`},
 ...quizSlides(9), resultSlide(9)
]}
));
