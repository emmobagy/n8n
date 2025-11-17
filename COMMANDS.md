# 📝 Comandi Utili - LinguaAI

Questa è una reference rapida di tutti i comandi che userai frequentemente.

---

## 🚀 Comandi di Sviluppo

### Installare dipendenze
```bash
npm install
```

### Avviare server di sviluppo
```bash
npm run dev
```
L'app sarà disponibile su http://localhost:3000

### Build per produzione (test locale)
```bash
npm run build
```

### Avviare build di produzione
```bash
npm run build
npm start
```

### Linting (controlla errori codice)
```bash
npm run lint
```

---

## 🗑️ Pulizia

### Pulire node_modules e reinstallare
```bash
rm -rf node_modules package-lock.json
npm install
```

### Pulire cache Next.js
```bash
rm -rf .next
npm run dev
```

---

## 📦 Git & GitHub

### Inizializzare repository
```bash
git init
git add .
git commit -m "Initial commit"
```

### Collegare a GitHub
```bash
git remote add origin https://github.com/tuousername/linguaai.git
git branch -M main
git push -u origin main
```

### Commit modifiche
```bash
git add .
git commit -m "Descrizione modifiche"
git push
```

### Vedere stato
```bash
git status
```

### Vedere log commit
```bash
git log --oneline
```

### Creare nuovo branch
```bash
git checkout -b feature/nome-feature
```

### Switchare branch
```bash
git checkout main
```

### Merge branch
```bash
git checkout main
git merge feature/nome-feature
```

---

## 🗄️ Supabase

### Eseguire migration SQL
1. Apri Supabase > SQL Editor
2. Copia contenuto di `supabase/schema.sql`
3. Click "Run"

### Vedere tabelle
```sql
SELECT * FROM user_profiles LIMIT 10;
SELECT * FROM conversations LIMIT 10;
SELECT * FROM messages LIMIT 10;
SELECT * FROM scenarios LIMIT 10;
SELECT * FROM vocabulary LIMIT 10;
```

### Contare record
```sql
SELECT COUNT(*) FROM user_profiles;
SELECT COUNT(*) FROM conversations;
SELECT COUNT(*) FROM messages;
```

### Cancellare tutti i dati (⚠️ ATTENZIONE)
```sql
TRUNCATE TABLE messages CASCADE;
TRUNCATE TABLE conversations CASCADE;
TRUNCATE TABLE vocabulary CASCADE;
TRUNCATE TABLE user_profiles CASCADE;
```

### Resettare database completo (⚠️ MASSIMA ATTENZIONE)
```sql
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
-- Poi ri-esegui tutto schema.sql
```

---

## 🤖 OpenAI

### Testare API key (cURL)
```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer sk-YOUR-API-KEY"
```

### Vedere utilizzo
Vai su: https://platform.openai.com/usage

### Vedere limiti
Vai su: https://platform.openai.com/account/limits

---

## 🌐 Vercel

### Installare Vercel CLI (opzionale)
```bash
npm install -g vercel
```

### Login
```bash
vercel login
```

### Deploy da terminale
```bash
vercel
```

### Deploy in produzione
```bash
vercel --prod
```

### Vedere logs
```bash
vercel logs
```

### Listare deployments
```bash
vercel list
```

---

## 🔍 Debug

### Vedere console logs
Apri browser > F12 > Console

### Vedere network requests
Apri browser > F12 > Network

### Vedere errori API in dev
Guarda il terminale dove hai fatto `npm run dev`

### Vedere errori build
```bash
npm run build
# Leggi gli errori nel output
```

---

## 📊 Database Queries Utili

### Top 10 utenti per conversazioni
```sql
SELECT user_id, total_conversations, streak_count
FROM user_profiles
ORDER BY total_conversations DESC
LIMIT 10;
```

### Conversazioni oggi
```sql
SELECT COUNT(*)
FROM conversations
WHERE DATE(started_at) = CURRENT_DATE;
```

### Parole più apprese
```sql
SELECT word, COUNT(*) as users_count
FROM vocabulary
GROUP BY word
ORDER BY users_count DESC
LIMIT 20;
```

### Scenari più popolari
```sql
SELECT s.name, COUNT(c.id) as conversation_count
FROM scenarios s
LEFT JOIN conversations c ON s.id = c.scenario_id
GROUP BY s.id, s.name
ORDER BY conversation_count DESC;
```

### Utenti attivi ultima settimana
```sql
SELECT COUNT(DISTINCT user_id)
FROM conversations
WHERE started_at > NOW() - INTERVAL '7 days';
```

---

## 🛠️ Troubleshooting Commands

### Verificare versione Node.js
```bash
node -v
# Deve essere >= 18.0.0
```

### Verificare versione npm
```bash
npm -v
```

### Verificare variabili d'ambiente
```bash
# Su Mac/Linux
cat .env

# Su Windows
type .env
```

### Verificare porte in uso
```bash
# Su Mac/Linux
lsof -i :3000

# Su Windows
netstat -ano | findstr :3000
```

### Killare processo sulla porta 3000
```bash
# Su Mac/Linux
kill -9 $(lsof -t -i:3000)

# Su Windows
taskkill /F /PID <PID>
```

---

## 📦 NPM Scripts Personalizzati

Puoi aggiungere questi al `package.json` > `scripts`:

### Type checking
```json
"type-check": "tsc --noEmit"
```

### Format codice
```json
"format": "prettier --write ."
```

### Pulire tutto
```json
"clean": "rm -rf .next node_modules"
```

Uso:
```bash
npm run type-check
npm run format
npm run clean
```

---

## 🔑 Environment Variables

### Vedere variabili caricate
```bash
# In un file JavaScript/TypeScript
console.log(process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log(process.env.OPENAI_API_KEY);
```

### Cambiare environment
```bash
# Development (usa .env)
npm run dev

# Production (usa variabili Vercel)
# Automatic when deployed
```

---

## 📱 Test Mobile

### Testare su mobile (stessa rete WiFi)

1. Trova il tuo IP locale:
   ```bash
   # Mac/Linux
   ifconfig | grep inet

   # Windows
   ipconfig
   ```

2. Avvia dev server:
   ```bash
   npm run dev
   ```

3. Sul telefono vai a:
   ```
   http://192.168.x.x:3000
   ```

---

## 🎨 Styling

### Rebuild Tailwind
Automatico con `npm run dev`, ma se hai problemi:

```bash
npx tailwindcss -i ./app/globals.css -o ./app/output.css --watch
```

---

## 🔒 Sicurezza

### Verificare dipendenze vulnerabili
```bash
npm audit
```

### Fixare vulnerabilità
```bash
npm audit fix
```

### Aggiornare dipendenze
```bash
npm update
```

---

## 💾 Backup

### Backup database Supabase
1. Vai su Supabase > Database > Backups
2. Download manual backup

### Backup codice
```bash
git push
# Il codice è su GitHub = backup automatico
```

### Export dati Supabase (SQL)
```sql
-- Esegui in SQL Editor e salva output
COPY (SELECT * FROM user_profiles) TO STDOUT WITH CSV HEADER;
COPY (SELECT * FROM conversations) TO STDOUT WITH CSV HEADER;
```

---

## 🚀 Performance

### Analizzare bundle size
```bash
npm run build
# Guarda l'output per vedere dimensioni bundle
```

### Lighthouse audit
1. Apri Chrome DevTools (F12)
2. Vai su "Lighthouse"
3. Click "Generate report"

---

## 📚 Documentazione Quick Links

- **Next.js:** https://nextjs.org/docs
- **Supabase:** https://supabase.com/docs
- **OpenAI:** https://platform.openai.com/docs
- **TailwindCSS:** https://tailwindcss.com/docs
- **Vercel:** https://vercel.com/docs

---

## 🆘 Comandi di Emergenza

### Reset completo progetto
```bash
# ⚠️ ATTENZIONE: Cancella tutto
rm -rf node_modules .next package-lock.json
npm install
npm run dev
```

### Rollback a commit precedente
```bash
git log --oneline  # Trova hash del commit
git reset --hard <commit-hash>
git push --force   # ⚠️ Solo se sei sicuro!
```

### Recuperare file cancellato
```bash
git checkout HEAD -- path/to/file
```

---

**Reference completa comandi - LinguaAI**
