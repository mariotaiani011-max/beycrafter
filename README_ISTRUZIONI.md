# Beycrafter — compilazione APK online

Questo progetto contiene la pagina HTML originale di Beycrafter e un workflow GitHub Actions che crea un APK Android di debug nel cloud.

## Requisiti
- Un account GitHub.
- Un repository **privato**.
- Nessun programma da installare sul PC: la compilazione avviene sui runner GitHub Actions.

## Caricamento su GitHub
1. Crea un nuovo repository privato chiamato `Beycrafter`.
2. Non aggiungere README, .gitignore o licenza durante la creazione.
3. Estrai questo ZIP sul PC.
4. Nella pagina del repository scegli **Add file → Upload files**.
5. Carica il contenuto della cartella estratta mantenendo le cartelle `www` e `.github`.
6. Premi **Commit changes**.

## Avvio compilazione
1. Apri la scheda **Actions** del repository.
2. Se GitHub chiede di abilitare i workflow, conferma.
3. Seleziona **Crea APK Beycrafter**.
4. Premi **Run workflow → Run workflow**.
5. Attendi che il job diventi verde.
6. Apri la compilazione completata e scarica l'artefatto `Beycrafter-APK-debug`.
7. Estrai lo ZIP scaricato: contiene `app-debug.apk`.

## Note importanti
- Questo genera un APK **debug** per test e installazione manuale, non un APK firmato per la pubblicazione sul Play Store.
- L'app HTML originale viene inserita senza riscriverne le funzionalità.
- Firebase resta configurato nel codice HTML originale. Prima della distribuzione pubblica vanno comunque verificate le regole di sicurezza Firebase e i domini/autorizzazioni OAuth.
- Il primo build crea il progetto Android al momento della compilazione; la cartella `android/` non è inclusa nel repository.
- Il package ID configurato è `com.ataler.beycrafter`.
