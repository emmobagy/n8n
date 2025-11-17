# 🌍 LinguaAI - App di Apprendimento Lingue con AI

Un'applicazione moderna per imparare le lingue attraverso conversazioni con un tutor AI intelligente, simile a Praktika.ai.

## 📋 Indice

1. [Panoramica](#panoramica)
2. [Funzionalità](#funzionalità)
3. [Tecnologie Utilizzate](#tecnologie-utilizzate)
4. [Setup Iniziale](#setup-iniziale)
5. [Configurazione Supabase](#configurazione-supabase)
6. [Configurazione OpenAI](#configurazione-openai)
7. [Avvio Locale](#avvio-locale)
8. [Deploy su Vercel](#deploy-su-vercel)
9. [Struttura del Progetto](#struttura-del-progetto)
10. [Costi Previsti](#costi-previsti)

---

## 🎯 Panoramica

LinguaAI è un'app mobile-first che permette di praticare conversazioni in lingua straniera con un'AI intelligente che:
- Corregge errori grammaticali in tempo reale
- Si adatta al tuo livello (Principiante/Intermedio/Avanzato)
- Offre scenari conversazionali realistici (ristorante, viaggio, lavoro, etc.)
- Traccia i tuoi progressi con streak giorni e statistiche dettagliate
- Salva automaticamente le nuove parole apprese

---

## ✨ Funzionalità

### Già Implementate ✅

- **Autenticazione Utenti** con Supabase Auth
- **Onboarding Flow** (selezione lingua, livello, obiettivi)
- **Dashboard** con statistiche, streak e accesso rapido
- **Chat AI Conversazionale** con correzioni grammaticali real-time
- **Scenari Predefiniti** (10+ scenari in Inglese, Spagnolo, Francese)
- **Tracking Progressi** (conversazioni, parole apprese, tempo pratica)
- **Profilo Utente** con statistiche dettagliate
- **Vocabolario Personalizzato** salva automaticamente nuove parole
- **Sistema di Livelli** che adatta la difficoltà
- **Mobile Responsive** ottimizzato per mobile-first

---

## 🛠 Tecnologie Utilizzate

| Tecnologia | Scopo | Costo |
|------------|-------|-------|
| **Next.js 14** | Framework React con App Router | Gratis |
| **TailwindCSS** | Styling responsive | Gratis |
| **Supabase** | Database + Authentication | Gratis fino a 500MB |
| **OpenAI GPT-3.5-turbo** | Conversazioni AI | ~€10-15/mese per 100 utenti |
| **Vercel** | Hosting e Deploy | Gratis |

**Costo Totale Stimato:** €10-20/mese per 100 utenti attivi ✅

---

## 🚀 Setup Iniziale

### Prerequisiti

Devi avere installato sul tuo computer:

1. **Node.js** (versione 18 o superiore)
   - Scarica da: https://nodejs.org/
   - Verifica installazione: apri il terminale e digita `node -v`

2. **npm** (viene installato automaticamente con Node.js)
   - Verifica installazione: `npm -v`

3. **Git** (opzionale, ma consigliato)
   - Scarica da: https://git-scm.com/

---

## 📦 Installazione Dipendenze

Apri il terminale nella cartella del progetto e esegui:

```bash
npm install
```

Questo comando installerà tutte le dipendenze necessarie (potrebbe richiedere 2-5 minuti).

---

## 🗄️ Configurazione Supabase

Supabase è il nostro database + sistema di autenticazione. È gratuito fino a 500MB di dati.

### Step 1: Crea Account Supabase

1. Vai su https://supabase.com
2. Clicca "Start your project"
3. Registrati con email o GitHub
4. Verifica la tua email

### Step 2: Crea un Nuovo Progetto

1. Clicca "New Project"
2. Compila:
   - **Name:** `linguaai` (o quello che preferisci)
   - **Database Password:** crea una password sicura (salvala!)
   - **Region:** scegli "Europe West" (più vicino all'Italia)
3. Clicca "Create new project"
4. Attendi 2-3 minuti che il progetto venga creato

### Step 3: Ottieni le API Keys

1. Nel tuo progetto Supabase, vai su **Settings** (icona ingranaggio in basso a sinistra)
2. Clicca su **API**
3. Troverai:
   - **Project URL** (es: `https://abcdefgh.supabase.co`)
   - **anon/public key** (una chiave lunga che inizia con `eyJ...`)

4. Copia questi valori, ti serviranno tra poco!

### Step 4: Configura il Database

1. Nel tuo progetto Supabase, vai su **SQL Editor** (icona database a sinistra)
2. Clicca "+ New query"
3. Apri il file `supabase/schema.sql` del progetto
4. **Copia TUTTO il contenuto** del file
5. **Incollalo** nell'editor SQL di Supabase
6. Clicca "Run" in basso a destra
7. Dovresti vedere il messaggio "Success. No rows returned"

✅ **Il tuo database è ora configurato!**

### Step 5: Abilita l'Autenticazione Email

1. Vai su **Authentication** > **Providers**
2. Assicurati che "Email" sia abilitato (interruttore verde)
3. **Disabilita** "Confirm email" per ora (per test più veloci)

---

## 🤖 Configurazione OpenAI

OpenAI fornisce l'AI per le conversazioni. GPT-3.5-turbo costa circa $0.002 per 1000 token (molto economico).

### Step 1: Crea Account OpenAI

1. Vai su https://platform.openai.com
2. Clicca "Sign up"
3. Registrati con email
4. Verifica la tua email

### Step 2: Aggiungi Credito

1. Vai su https://platform.openai.com/account/billing
2. Clicca "Add payment method"
3. Aggiungi una carta (richiede minimo $5 di credito)
4. Ti consiglio di impostare un **limite di spesa mensile** di $20-30 per sicurezza

### Step 3: Crea API Key

1. Vai su https://platform.openai.com/api-keys
2. Clicca "+ Create new secret key"
3. Dai un nome: "LinguaAI"
4. Clicca "Create secret key"
5. **COPIA LA CHIAVE IMMEDIATAMENTE** (inizia con `sk-...`)
6. ⚠️ **IMPORTANTE:** Non potrai più vederla! Salvala in un posto sicuro!

---

## 🔑 Configurazione Variabili d'Ambiente

Ora dobbiamo dire all'app come connettersi a Supabase e OpenAI.

### Step 1: Crea il file .env

1. Nella cartella principale del progetto, crea un file chiamato `.env` (senza estensione)
2. Copia il contenuto del file `.env.example`
3. Sostituisci i valori con quelli reali:

```env
# SUPABASE (presi dallo Step 3 della configurazione Supabase)
NEXT_PUBLIC_SUPABASE_URL=https://tuoprogetto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...tua-chiave-anon

# OPENAI (preso dallo Step 3 della configurazione OpenAI)
OPENAI_API_KEY=sk-...tua-chiave-openai

# APP
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Salva il file

⚠️ **IMPORTANTE:** Il file `.env` contiene chiavi segrete! Non condividerlo mai e non caricarlo su GitHub (è già nel `.gitignore`).

---

## 🎮 Avvio Locale

Ora sei pronto per avviare l'app sul tuo computer!

### Step 1: Avvia il Server di Sviluppo

Nel terminale, nella cartella del progetto, esegui:

```bash
npm run dev
```

Vedrai un output simile a:

```
▲ Next.js 14.2.5
- Local:        http://localhost:3000
- Ready in 2.3s
```

### Step 2: Apri l'App nel Browser

1. Apri il browser (Chrome, Safari, Firefox, etc.)
2. Vai su: http://localhost:3000
3. Dovresti vedere la homepage di LinguaAI! 🎉

### Step 3: Testa l'App

1. Clicca su "Inizia Gratis"
2. Registrati con una email
3. Completa l'onboarding (scegli lingua, livello, obiettivo)
4. Prova a iniziare una conversazione!

---

## 🌐 Deploy su Vercel (Hosting Gratuito)

Quando sei pronto per mettere l'app online:

### Step 1: Prepara il Codice

1. Se usi Git, fai commit di tutti i file:
   ```bash
   git add .
   git commit -m "Initial commit"
   ```

2. Carica il codice su GitHub:
   - Crea un repository su https://github.com
   - Segui le istruzioni per caricare il codice

### Step 2: Deploy su Vercel

1. Vai su https://vercel.com
2. Clicca "Sign up" e registrati con GitHub
3. Clicca "Add New Project"
4. Seleziona il repository `linguaai`
5. Vercel rileverà automaticamente che è un progetto Next.js

### Step 3: Configura le Variabili d'Ambiente

1. Prima di fare il deploy, clicca su "Environment Variables"
2. Aggiungi le stesse variabili del file `.env`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`
   - `NEXT_PUBLIC_APP_URL` (questa volta sarà: `https://tuoapp.vercel.app`)

3. Clicca "Deploy"
4. Attendi 2-3 minuti

✅ **La tua app è online!** Vercel ti darà un URL tipo: `https://linguaai.vercel.app`

### Step 4: Aggiorna l'URL in Supabase

1. Torna su Supabase > **Authentication** > **URL Configuration**
2. Aggiungi il tuo URL Vercel alle "Site URL" e "Redirect URLs"
3. Salva

---

## 📁 Struttura del Progetto

```
linguaai/
├── app/                          # Pagine Next.js (App Router)
│   ├── page.tsx                 # Homepage
│   ├── layout.tsx               # Layout principale
│   ├── globals.css              # Stili globali
│   ├── auth/                    # Autenticazione
│   │   ├── login/page.tsx       # Pagina login
│   │   └── signup/page.tsx      # Pagina registrazione
│   ├── onboarding/page.tsx      # Onboarding flow
│   ├── dashboard/page.tsx       # Dashboard principale
│   ├── conversation/            # Sistema conversazioni
│   │   ├── scenarios/page.tsx   # Selezione scenari
│   │   └── [id]/page.tsx        # Chat conversazionale
│   ├── profile/page.tsx         # Profilo utente
│   ├── settings/page.tsx        # Impostazioni
│   └── api/                     # API Routes
│       └── chat/route.ts        # Endpoint chat AI
│
├── components/                   # Componenti React riutilizzabili
│   ├── ui/                      # Componenti UI base
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Progress.tsx
│   ├── ProtectedRoute.tsx       # Protezione route autenticate
│   └── Navigation.tsx           # Barra di navigazione
│
├── lib/                         # Utilità e configurazioni
│   ├── supabase.ts             # Client Supabase + Types
│   ├── openai.ts               # Integrazione OpenAI
│   └── utils.ts                # Funzioni helper
│
├── store/                       # State management (Zustand)
│   ├── useUserStore.ts         # Store utente
│   └── useConversationStore.ts # Store conversazioni
│
├── supabase/                    # Database schema
│   └── schema.sql              # Schema completo DB
│
├── .env.example                 # Template variabili d'ambiente
├── package.json                 # Dipendenze npm
├── tailwind.config.ts          # Configurazione Tailwind
├── tsconfig.json               # Configurazione TypeScript
└── next.config.js              # Configurazione Next.js
```

---

## 💰 Costi Previsti Dettagliati

### Breakdown per 100 Utenti Attivi/Mese

#### 1. Supabase (Database + Auth)
- **Tier:** Free
- **Limiti:**
  - 500 MB di database storage
  - 2 GB di bandwidth
  - 50,000 utenti autenticati
- **Costo:** €0/mese
- **Quando upgradare:** Se superi 500MB di dati (circa 50,000+ conversazioni)

#### 2. OpenAI API (GPT-3.5-turbo)
- **Modello:** gpt-3.5-turbo
- **Prezzo:** $0.002 per 1K tokens
- **Stima utilizzo:**
  - Media 50 messaggi/utente/mese
  - ~200 tokens per scambio (user + AI)
  - 100 utenti × 50 messaggi × 200 tokens = 1,000,000 tokens
  - Costo: $2-5/mese (con correzioni e vocabolario)
- **Costo stimato:** €10-15/mese

#### 3. Vercel (Hosting)
- **Tier:** Hobby (Free)
- **Limiti:**
  - 100 GB bandwidth/mese
  - Build time illimitato
  - Serverless function executions: 100GB-Hours
- **Costo:** €0/mese
- **Quando upgradare:** Se superi 100GB bandwidth (circa 1000+ utenti attivi)

### Totale Mensile: €10-15/mese ✅

### Quando Scalare (1000+ utenti):

| Servizio | Tier | Costo/mese |
|----------|------|------------|
| Supabase | Pro | $25 (~€23) |
| OpenAI | Pay-as-you-go | ~€100-150 |
| Vercel | Pro | $20 (~€18) |
| **TOTALE** | | **~€140-190/mese** |

---

## 🎨 Personalizzazione

### Cambiare Colori

Apri `tailwind.config.ts` e modifica la sezione `colors > primary`:

```typescript
primary: {
  50: '#f0f9ff',   // Più chiaro
  600: '#0ea5e9',  // Colore principale
  700: '#0369a1',  // Più scuro
}
```

### Aggiungere Nuovi Scenari

1. Apri Supabase > SQL Editor
2. Esegui questo comando per aggiungere uno scenario:

```sql
INSERT INTO scenarios (name, description, category, difficulty, prompt, icon, language)
VALUES (
  'Al Bar',
  'Ordina un caffè e chiacchiera con il barista',
  'daily',
  'beginner',
  'You are a friendly barista. Help the customer order a coffee and have a casual chat.',
  '☕',
  'en'
);
```

### Aggiungere Nuove Lingue

Modifica i file:
- `app/onboarding/page.tsx` (aggiungi lingua alla lista LANGUAGES)
- `app/settings/page.tsx` (aggiungi lingua alla lista LANGUAGES)
- Aggiungi scenari per quella lingua nel database

---

## 🐛 Troubleshooting

### Errore: "Module not found"
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Errore: "Supabase connection failed"
- Verifica che `.env` abbia le chiavi corrette
- Verifica che il progetto Supabase sia attivo
- Riavvia il server: `npm run dev`

### Errore: "OpenAI API error"
- Verifica che la chiave API sia corretta
- Controlla che hai credito sul account OpenAI
- Verifica limiti di rate (max 3 req/min nel tier free)

### L'app è lenta
- OpenAI può richiedere 2-5 secondi per rispondere (normale)
- Controlla la connessione internet
- Verifica che non ci siano errori nella console del browser

### Non ricevo email di conferma
- Vai su Supabase > Authentication > Providers
- Disabilita "Confirm email" per i test
- In produzione, configura un provider SMTP custom

---

## 📚 Risorse Utili

- [Documentazione Next.js](https://nextjs.org/docs)
- [Documentazione Supabase](https://supabase.com/docs)
- [Documentazione OpenAI](https://platform.openai.com/docs)
- [Documentazione Vercel](https://vercel.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

---

## 🆘 Supporto

Se hai problemi:

1. Controlla la sezione [Troubleshooting](#troubleshooting)
2. Verifica i log della console del browser (F12 > Console)
3. Verifica i log di Vercel (se deployed)
4. Controlla Usage di OpenAI per vedere se le chiamate API funzionano

---

## 🎉 Prossimi Step Consigliati

Una volta che l'app funziona:

1. **Aggiungi più scenari** nel database
2. **Personalizza i colori** per il tuo brand
3. **Testa con utenti reali** e raccogli feedback
4. **Implementa analytics** (Google Analytics, Plausible)
5. **Aggiungi sistema di pagamento** (Stripe) se vuoi monetizzare
6. **Implementa notifiche push** per ricordare agli utenti di praticare
7. **Aggiungi gamification** (badges, classifiche, etc.)

---

## 📄 Licenza

Questo progetto è privato. Tutti i diritti riservati.

---

**Buon apprendimento con LinguaAI! 🚀**
