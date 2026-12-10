# Robottino AI proxy (Cloudflare Workers)

Il Worker mantiene la chiave Gemini sul server. **Non inserire mai le chiavi in questo repository o nel sito statico.**

## 1. Crea il Worker
1. Apri https://dash.cloudflare.com/ e accedi.
2. Vai in **Workers & Pages** → **Create** → **Create Worker**.
3. Dagli il nome `robottino-ai-proxy`.
4. Apri **Edit code**, sostituisci il codice di esempio con il contenuto di `worker.js`, quindi fai **Deploy**.

## 2. Aggiungi i segreti
Nel Worker apri **Settings** → **Variables and Secrets** e aggiungi come **Secret**:
- `GEMINI_API_KEY`: la tua chiave API di Google AI Studio.
- `ROBOT_PROXY_TOKEN`: una password casuale lunga (almeno 32 caratteri), generata e conservata da te.

Non usare variabili di tipo testo normale per questi due valori. Non inviarli in chat e non inserirli in GitHub.

## 3. Configura Robottino
Copia l'indirizzo del Worker, ad esempio `https://robottino-ai-proxy.<tuo-account>.workers.dev`, e aggiungi `/v1`.

Nel pannello genitori di Robottino inserisci:
- URL proxy: l'indirizzo con `/v1`.
- Token accesso Robottino: il valore di `ROBOT_PROXY_TOKEN`.

La chiave `GEMINI_API_KEY` non va mai inserita nel sito o nel browser.

## Note
- Il Worker accetta richieste solo dal sito GitHub Pages Robottino indicato nel codice e solo con il token corretto.
- Il token client è comunque presente sul dispositivo che lo usa: non è la chiave Gemini. Per un'app pubblica destinata a molti utenti, aggiungere autenticazione individuale e limiti di utilizzo lato Cloudflare prima di distribuirla ampiamente.
- Il Worker inoltra le richieste al formato OpenAI-compatible di Gemini.
