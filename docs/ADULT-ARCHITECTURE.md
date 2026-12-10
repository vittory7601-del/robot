# Robottino Adult — Architettura v1

## Visione
Coach personale 360° per un solo utente. Personalità amichevole, empatica e schietta. Proattività elevata ma subordinata a consenso esplicito, controlli revocabili e limiti configurabili.

## Principi non negoziabili
- Adulto, privato e single-user: nessun account o sincronizzazione cloud nella prima versione.
- Local-first: diario, obiettivi, check-in, profilo e memoria funzionano offline.
- AI online facoltativa: nessuna chiave API nel browser; integrazione solo tramite proxy server-side e consenso.
- Trasparenza della memoria: distinguere fatti dichiarati, eventi, osservazioni e ipotesi; mostrare origine e consentire correzione/esportazione/cancellazione.
- Proattività con permesso: nessuna notifica, contatto o azione esterna senza autorizzazione granulare.
- Sicurezza: backup JSON, validazione importazioni, nessuna promessa di coaching medico/psicologico/finanziario professionale.

## Architettura logica
1. Experience layer: PWA responsive, dashboard, conversazione, diario, percorso, memoria e impostazioni.
2. Coach Engine: obiettivi, micro-azioni, routine, riflessioni e revisione settimanale.
3. Proactive Engine: regole locali e suggerimenti; scheduler/notifiche solo dopo permesso esplicito.
4. Memory Engine: profilo, episodi, preferenze, abitudini, progressi e pattern; ogni elemento ha tipo, data, provenienza e confidenza.
5. AI Gateway: provider indipendente dietro proxy; invio al modello solo dei dati selezionati e autorizzati.
6. Storage: IndexedDB primario; export/import JSON. Nessun dato personale inviato online per default.

## Modello dati v1
- profile: nome facoltativo, preferenze comunicative, aree di interesse, valori e confini.
- goals: titolo, area, descrizione, stato, scadenza facoltativa, prossima azione.
- journal: testo, timestamp, tag facoltativi, stato emotivo auto-dichiarato facoltativo.
- checkins: energia, umore, focus, nota facoltativa, timestamp.
- memory: categoria, contenuto, tipo (dichiarato/osservato/ipotesi), fonte, confidenza, createdAt, updatedAt.
- permissions: promemoria, check-in proattivi, analisi AI, condivisione dati; default off.
- settings: tono, frequenza, orari consentiti, preferenze e versione schema.

## MVP implementato in questa fase
- Shell PWA indipendente in /adult/.
- Dashboard, obiettivi, diario, check-in, memoria trasparente.
- Persistenza IndexedDB con fallback locale.
- Esportazione e importazione backup JSON.
- Controlli proattività impostati su OFF per default.
- Nessuna chiamata AI, nessuna notifica automatica, nessuna raccolta remota.

## Roadmap
A. Fondazione locale e UX (questa fase).
B. Test Android reale, installazione PWA, offline, backup/restore.
C. Profilo guidato e memoria strutturata con revisione/approvazione utente.
D. Coach Engine e revisioni settimanali.
E. Proattività: promemoria e notifiche opt-in con fasce orarie e pausa.
F. AI Gateway opzionale con provider selezionabile, budget/limiti e privacy preview.
G. Avatar 3D e voce, dopo validazione della UX e delle prestazioni sul dispositivo.

## Criteri di accettazione
- Avvio offline dopo primo caricamento online.
- Nessuna perdita dei dati dopo ricarica/chiusura.
- Backup esportabile e ripristinabile.
- Nessuna notifica o invio AI senza permesso.
- L'utente può modificare/cancellare ogni dato di memoria.
