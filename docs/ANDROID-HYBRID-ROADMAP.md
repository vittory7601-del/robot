# Robottino Hybrid Android — piano tecnico

## Obiettivo

Usare il Samsung Galaxy A15 come dispositivo principale. L'app deve mantenere il robot 3D e le funzioni locali anche senza rete; l'IA online è facoltativa e non deve essere necessaria per i comandi di base.

## Stato rilevato nel progetto (10 dicembre 2026)

- L'app è attualmente una pagina HTML singola (index.html, circa 955 KB) con Three.js 0.155 già incorporato nel file: il motore 3D non richiede un download separato a ogni avvio.
- La logica locale, i comandi, le animazioni, la voce sintetizzata tramite speechSynthesis e diverse memorie sono già presenti.
- Le preferenze e le memorie usano principalmente localStorage; non è ancora presente IndexedDB.
- Il riconoscimento vocale usa SpeechRecognition / webkitSpeechRecognition, che su Android/Chrome può dipendere dai servizi vocali e dalla connessione: non va considerato garantito offline.
- La chat IA è stata già impostata per passare dal proxy Gemini; non è presente un modello linguistico locale integrato.
- Non è stato rilevato un service worker: l'app non va ancora dichiarata pienamente disponibile offline.

## Architettura scelta

### 1. Nucleo locale (deve funzionare senza Internet)
- Render 3D, controlli touch, movimenti, stanze e personaggi.
- Comandi deterministici e risposte di base per le funzioni già implementate.
- Memoria e preferenze salvate sul dispositivo.
- Sintesi vocale del sistema quando disponibile.
- Nessuna chiamata di rete per le funzioni locali.

### 2. IA online facoltativa
- Gemini resta un'opzione esplicita, non un requisito per aprire o usare il robot.
- Se la rete o il proxy non sono disponibili, l'app deve tornare ai comandi e alle risposte locali senza bloccarsi.
- La chiave Gemini resta esclusivamente lato server; non va mai inserita nel codice del sito o in localStorage.

### 3. Modello IA locale: fase sperimentale
- Non integrare subito un modello pesante nella pagina web.
- Prima verificare la variante esatta del Galaxy A15 (RAM e chipset) e le prestazioni reali.
- Valutare un modello piccolo e quantizzato tramite runtime Android compatibile; se il runtime non è disponibile o il telefono non regge, mantenere la modalità locale a regole + memoria.
- Non scaricare modelli automaticamente e non consumare dati mobili senza consenso.

## Fasi di implementazione

1. Audit e protezione: completato. Lavoro isolato nel branch feature/android-hybrid-local; main e backup non modificati.
2. Offline-first PWA: prima implementazione completata nel branch. Aggiunti manifest, icona SVG, service worker con cache versionata e indicatore online/offline. Collaudo reale su Android ancora da eseguire; offline disponibile solo dopo il primo caricamento online riuscito.
3. Persistenza: mantenere compatibilità con i dati localStorage; introdurre IndexedDB solo per dati più grandi e backup/esportazione.
4. Fallback IA: separare il router delle richieste; se Gemini non è configurato o non risponde, rispondere con capacità locali senza mostrare errori tecnici.
5. Voce Android: distinguere sintesi vocale (output) e riconoscimento (input); indicare chiaramente quando il riconoscimento richiede rete e offrire input testuale.
6. Modello locale opzionale: prototipo isolato e misurazione di RAM, temperatura, batteria e latenza prima di integrarlo.
7. Collaudo: Chrome Android, installazione PWA, avvio offline, riapertura, aggiornamento e recupero dei dati.

## Stato della prima implementazione

- Aggiunti sw.js, manifest.webmanifest e icon.svg.
- index.html registra il service worker e mostra lo stato della connessione.
- Non è stata modificata la chat IA né è stato introdotto un modello generativo locale.
- Il collaudo sul Galaxy A15 è ancora necessario prima di unire le modifiche in main.

## Criteri di accettazione

- Il robot 3D e i comandi essenziali si avviano senza rete dopo il primo caricamento/cache.
- La memoria locale sopravvive alla chiusura e riapertura del browser.
- Se Gemini è disattivato o irraggiungibile, l'app resta utilizzabile.
- Nessuna chiave API o token segreto viene inserito nel repository.
- Nessuna modifica viene trasferita su main senza verifica sul Galaxy A15.

## Nota importante

IA locale può significare due cose diverse: comandi e dialoghi predefiniti con memoria locale, oppure un vero modello generativo che gira sul telefono. La prima è realistica come prima fase; la seconda va validata sul modello hardware esatto del Galaxy A15 e potrebbe essere limitata da RAM, chipset e supporto runtime. Non promettere prestazioni da Gemini in modalità offline.