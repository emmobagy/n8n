# ⚡ Guida Rapida Setup - LinguaAI

Questa è una guida veloce per chi vuole partire subito. Per dettagli completi, vedi [README.md](README.md).

---

## 📦 1. Installa Dipendenze (5 minuti)

```bash
# Nella cartella del progetto
npm install
```

---

## 🗄️ 2. Configura Supabase (10 minuti)

### A. Crea Progetto
1. Vai su https://supabase.com
2. Registrati e crea nuovo progetto
3. Nome: `linguaai`, Region: `Europe West`
4. Aspetta che venga creato

### B. Ottieni API Keys
1. Vai su **Settings** > **API**
2. Copia:
   - `Project URL`
   - `anon public key`

### C. Configura Database
1. Vai su **SQL Editor**
2. Copia TUTTO il contenuto di `supabase/schema.sql`
3. Incolla e clicca **Run**
4. Deve dire "Success"

### D. Abilita Auth Email
1. Vai su **Authentication** > **Providers**
2. Abilita "Email"
3. Disabilita "Confirm email" (per test)

---

## 🤖 3. Configura OpenAI (5 minuti)

1. Vai su https://platform.openai.com
2. Registrati e aggiungi credito ($5 minimo)
3. Vai su https://platform.openai.com/api-keys
4. Crea nuova chiave "LinguaAI"
5. Copia la chiave (inizia con `sk-...`)

---

## 🔑 4. Crea File .env (2 minuti)

Crea un file `.env` nella root del progetto con questo contenuto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://TUOPROGETTO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Sostituisci i valori con quelli veri di Supabase e OpenAI!

---

## 🚀 5. Avvia l'App (1 minuto)

```bash
npm run dev
```

Apri il browser su: http://localhost:3000

✅ **Done!** Ora puoi registrarti e testare l'app!

---

## 🌐 6. Deploy su Vercel (Opzionale - 10 minuti)

### A. Carica su GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/tuousername/linguaai.git
git push -u origin main
```

### B. Deploy su Vercel
1. Vai su https://vercel.com
2. Registrati con GitHub
3. Click "New Project"
4. Seleziona il repository
5. Aggiungi le variabili d'ambiente:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`
   - `NEXT_PUBLIC_APP_URL` (metti l'URL di Vercel)
6. Click "Deploy"

Aspetta 2-3 minuti e la tua app sarà online! 🎉

---

## 🐛 Problemi Comuni

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Supabase connection failed"
- Controlla che le chiavi in `.env` siano corrette
- Riavvia il server: `npm run dev`

### "OpenAI API error"
- Controlla che la chiave sia corretta
- Verifica di avere credito su OpenAI

---

## 📞 Hai bisogno di aiuto?

Vedi il [README.md](README.md) per la guida completa!
