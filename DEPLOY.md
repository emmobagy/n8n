# 🚀 Guida Deploy Vercel - LinguaAI

Questa guida ti aiuterà a mettere la tua app online su Vercel (hosting gratuito).

---

## ✅ Prerequisiti

Prima di iniziare, assicurati di avere:

- [x] App funzionante in locale (`npm run dev` funziona)
- [x] Supabase configurato
- [x] OpenAI API key configurata
- [x] Account GitHub (gratuito)
- [x] Git installato sul tuo computer

---

## 📝 Step 1: Prepara il Codice

### A. Inizializza Git (se non l'hai già fatto)

Apri il terminale nella cartella del progetto:

```bash
git init
git add .
git commit -m "Initial commit: LinguaAI MVP"
```

### B. Crea Repository GitHub

1. Vai su https://github.com
2. Clicca sul `+` in alto a destra > "New repository"
3. Compila:
   - **Repository name:** `linguaai` (o quello che preferisci)
   - **Description:** "AI-powered language learning app"
   - **Private/Public:** Scegli "Private" (consigliato)
   - ❌ **NON** selezionare "Add a README file"
4. Clicca "Create repository"

### C. Collega e Carica il Codice

GitHub ti mostrerà dei comandi. Copia e incolla nel terminale:

```bash
git remote add origin https://github.com/tuousername/linguaai.git
git branch -M main
git push -u origin main
```

Se ti chiede username/password:
- **Username:** il tuo username GitHub
- **Password:** usa un [Personal Access Token](https://github.com/settings/tokens) invece della password

✅ Il tuo codice è ora su GitHub!

---

## 🌐 Step 2: Deploy su Vercel

### A. Crea Account Vercel

1. Vai su https://vercel.com
2. Clicca "Sign Up"
3. Scegli "Continue with GitHub"
4. Autorizza Vercel ad accedere al tuo GitHub

### B. Importa il Progetto

1. Nella dashboard Vercel, clicca "Add New..." > "Project"
2. Vercel mostrerà i tuoi repository GitHub
3. Trova `linguaai` e clicca "Import"
4. Vercel rileverà automaticamente che è un progetto Next.js ✅

### C. Configura il Progetto

**Framework Preset:** Next.js (già selezionato)
**Root Directory:** `./` (lascia default)
**Build Command:** `npm run build` (già impostato)
**Output Directory:** `.next` (già impostato)

Non modificare nulla, Vercel ha già rilevato tutto!

### D. Aggiungi Variabili d'Ambiente

Questa è la parte **PIÙ IMPORTANTE**! ⚠️

1. Espandi la sezione "Environment Variables"
2. Aggiungi UNA PER UNA queste variabili:

#### Variabile 1: NEXT_PUBLIC_SUPABASE_URL
- **Key:** `NEXT_PUBLIC_SUPABASE_URL`
- **Value:** `https://tuoprogetto.supabase.co` (dal tuo Supabase)
- Seleziona tutti gli ambienti (Production, Preview, Development)

#### Variabile 2: NEXT_PUBLIC_SUPABASE_ANON_KEY
- **Key:** `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Value:** `eyJ...` (la tua anon key di Supabase)
- Seleziona tutti gli ambienti

#### Variabile 3: OPENAI_API_KEY
- **Key:** `OPENAI_API_KEY`
- **Value:** `sk-...` (la tua OpenAI API key)
- Seleziona tutti gli ambienti

#### Variabile 4: NEXT_PUBLIC_APP_URL
- **Key:** `NEXT_PUBLIC_APP_URL`
- **Value:** Lascia vuoto per ora (lo aggiorneremo dopo)
- Seleziona tutti gli ambienti

### E. Deploy!

1. Clicca "Deploy" in basso
2. Vercel inizierà il build (richiede 2-3 minuti)
3. Vedrai i log del build in tempo reale
4. Se tutto va bene, vedrai "🎉 Congratulations!"

---

## 🔗 Step 3: Ottieni l'URL dell'App

Dopo il deploy, Vercel ti darà un URL tipo:

```
https://linguaai-abc123.vercel.app
```

### A. Aggiorna NEXT_PUBLIC_APP_URL

1. In Vercel, vai su **Settings** > **Environment Variables**
2. Trova `NEXT_PUBLIC_APP_URL`
3. Clicca "Edit"
4. Sostituisci il valore con il tuo URL Vercel
5. Clicca "Save"
6. Vai su **Deployments**
7. Clicca sui tre puntini dell'ultimo deployment > "Redeploy"

---

## 🔐 Step 4: Configura Supabase per Produzione

Ora devi dire a Supabase di accettare richieste dal tuo dominio Vercel.

### A. Aggiungi URL al Supabase Auth

1. Vai sul tuo progetto Supabase
2. Vai su **Authentication** > **URL Configuration**
3. Trova "Site URL" e mettici: `https://linguaai-abc123.vercel.app`
4. Trova "Redirect URLs" e aggiungi:
   ```
   https://linguaai-abc123.vercel.app/**
   https://linguaai-abc123.vercel.app/auth/callback
   ```
5. Clicca "Save"

✅ **La tua app è LIVE!** 🎉

---

## 🎨 Step 5: Personalizza il Dominio (Opzionale)

Se vuoi un dominio personalizzato tipo `linguaai.com`:

### A. Compra un Dominio

Compra un dominio da:
- Namecheap (~€10/anno)
- Google Domains (~€12/anno)
- Cloudflare (~€8/anno)

### B. Collega a Vercel

1. In Vercel, vai su **Settings** > **Domains**
2. Clicca "Add Domain"
3. Inserisci il tuo dominio: `linguaai.com`
4. Vercel ti darà dei DNS records da aggiungere
5. Vai sul sito dove hai comprato il dominio
6. Aggiungi i DNS records che Vercel ti ha dato
7. Aspetta 24-48 ore per la propagazione DNS

✅ La tua app sarà su `https://linguaai.com`!

---

## 🔄 Step 6: Aggiornare l'App

Ogni volta che vuoi fare modifiche:

### A. Modifica in Locale

1. Fai le tue modifiche al codice
2. Testa in locale: `npm run dev`
3. Verifica che tutto funzioni

### B. Deploy Nuova Versione

```bash
git add .
git commit -m "Descrizione delle modifiche"
git push
```

Vercel rileverà automaticamente il push e farà il deploy! 🚀

Riceverai una email quando il deploy è completato.

---

## 📊 Step 7: Monitora l'App

### A. Analytics

In Vercel, vai su **Analytics** per vedere:
- Visite giornaliere
- Pagine più visitate
- Performance (Core Web Vitals)
- Errori

### B. Logs

In Vercel, vai su **Logs** per vedere:
- Errori delle API
- Console logs
- Richieste alle serverless functions

### C. Supabase Dashboard

In Supabase, vai su **Database** per vedere:
- Numero di utenti registrati
- Conversazioni create
- Storage utilizzato

---

## 🐛 Troubleshooting Deploy

### Errore: "Build failed"

**Causa:** Errori di TypeScript o sintassi

**Soluzione:**
```bash
# Testa il build in locale
npm run build

# Se ci sono errori, correggili e riprova
```

### Errore: "Module not found"

**Causa:** Dipendenza mancante

**Soluzione:**
```bash
# Verifica package.json
npm install
git add package-lock.json
git commit -m "Update dependencies"
git push
```

### Errore: "Environment variable missing"

**Causa:** Variabile d'ambiente non configurata

**Soluzione:**
1. Vai su Vercel > Settings > Environment Variables
2. Verifica che tutte e 4 le variabili siano presenti
3. Redeploy

### L'app non carica / Pagina bianca

**Causa:** Errore JavaScript

**Soluzione:**
1. Apri la console del browser (F12)
2. Guarda gli errori
3. Controlla i logs in Vercel > Logs
4. Verifica che le API keys siano corrette

### "Failed to fetch" su chiamate API

**Causa:** CORS o URL Supabase sbagliato

**Soluzione:**
1. Verifica `NEXT_PUBLIC_SUPABASE_URL` in Vercel
2. Verifica che le Redirect URLs in Supabase includano il tuo dominio Vercel
3. Controlla i Network logs nel browser (F12 > Network)

---

## 💰 Costi Vercel

### Piano Hobby (Gratuito) ✅

Include:
- ✅ Deployment illimitati
- ✅ 100 GB bandwidth/mese
- ✅ Serverless Functions
- ✅ SSL certificate automatico
- ✅ Analytics base
- ❌ Solo 1 utente (team non supportati)

**Perfetto per MVP e test!**

### Quando Fare Upgrade?

Fai upgrade a **Pro Plan ($20/mese)** quando:
- Superi 100 GB bandwidth/mese (~1000+ utenti attivi)
- Hai bisogno di team members
- Vuoi password protection per preview
- Vuoi analytics avanzati

---

## 📈 Best Practices

### 1. Branch Strategy

Usa branch separati per feature:

```bash
# Crea branch per nuova feature
git checkout -b feature/nuova-funzionalita

# Fai modifiche e commit
git add .
git commit -m "Add nuova funzionalità"

# Push del branch
git push origin feature/nuova-funzionalita

# Su GitHub, crea una Pull Request
# Vercel creerà un PREVIEW deployment automaticamente!

# Dopo il merge, il main deployment si aggiorna
```

### 2. Environment Variables Secrets

Per variabili sensibili (API keys):
- ✅ Mai commitarle nel codice
- ✅ Usa sempre Environment Variables in Vercel
- ✅ Usa `.env.example` per documentare quali servono
- ✅ Aggiungi `.env` al `.gitignore`

### 3. Monitoring

Configura notifiche:
1. Vercel > Settings > Notifications
2. Abilita email per:
   - ✅ Deploy failed
   - ✅ Deploy succeeded (opzionale)
   - ✅ Domain configuration changes

---

## 🎯 Checklist Pre-Launch

Prima di condividere l'app con utenti reali:

- [ ] Tutte le pagine funzionano (testa manualmente)
- [ ] Registrazione e login funzionano
- [ ] Onboarding completo funziona
- [ ] Conversazioni AI funzionano
- [ ] Dashboard mostra dati corretti
- [ ] Mobile responsive (testa su telefono)
- [ ] Variabili d'ambiente corrette in Vercel
- [ ] Supabase Redirect URLs configurate
- [ ] OpenAI API ha credito sufficiente
- [ ] SSL attivo (lucchetto verde nel browser)
- [ ] Analytics Vercel attivi
- [ ] Backup del database (export Supabase)

---

## 🆘 Supporto

Se hai problemi con il deploy:

1. **Logs Vercel:**
   Vercel > Deployments > [ultimo deploy] > Logs

2. **Supabase Logs:**
   Supabase > Logs > API Logs

3. **Browser Console:**
   F12 > Console (guarda errori JavaScript)

4. **Community:**
   - [Vercel Discord](https://vercel.com/discord)
   - [Supabase Discord](https://discord.supabase.com/)
   - [Next.js Discord](https://nextjs.org/discord)

---

## 🎉 Congratulazioni!

La tua app è online e accessibile a chiunque nel mondo! 🌍

Prossimi step:
1. Condividi con amici per beta testing
2. Raccogli feedback
3. Itera e migliora
4. Scala quando necessario

**Buona fortuna con LinguaAI!** 🚀
