# 🏗️ Architettura LinguaAI

Questo documento spiega come funziona l'applicazione dal punto di vista tecnico.

---

## 📊 Diagramma Architettura

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND (Next.js)                    │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Homepage   │  │ Auth Pages   │  │  Dashboard   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Conversation │  │   Profile    │  │  Settings    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                           │
                           │ API Calls
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   API ROUTES (Next.js)                       │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  /api/chat  → Gestisce chiamate OpenAI               │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                           │
          ┌────────────────┴────────────────┐
          ▼                                  ▼
┌──────────────────────┐         ┌──────────────────────┐
│   SUPABASE (BaaS)    │         │   OPENAI API         │
│                      │         │                      │
│  • PostgreSQL DB     │         │  • GPT-3.5-turbo     │
│  • Authentication    │         │  • Conversazioni AI  │
│  • Row Level Security│         │  • Correzioni        │
│  • Realtime (future) │         │  • Vocabolario       │
└──────────────────────┘         └──────────────────────┘
```

---

## 🗄️ Schema Database

### Tabelle Principali

#### `user_profiles`
Profilo utente con preferenze di apprendimento.

```sql
- id (UUID, PK)
- user_id (UUID, FK → auth.users)
- native_language (VARCHAR)
- learning_language (VARCHAR)
- level (ENUM: beginner/intermediate/advanced)
- daily_goal_minutes (INTEGER)
- streak_count (INTEGER)
- total_conversations (INTEGER)
- total_words_learned (INTEGER)
- created_at, updated_at (TIMESTAMP)
```

#### `scenarios`
Scenari conversazionali predefiniti.

```sql
- id (UUID, PK)
- name (VARCHAR)
- description (TEXT)
- category (ENUM: daily/travel/work/social)
- difficulty (ENUM: beginner/intermediate/advanced)
- prompt (TEXT) → Istruzioni per l'AI
- icon (VARCHAR)
- language (VARCHAR)
```

#### `conversations`
Singole sessioni di conversazione.

```sql
- id (UUID, PK)
- user_id (UUID, FK → auth.users)
- scenario_id (UUID, FK → scenarios)
- language (VARCHAR)
- level (VARCHAR)
- started_at, ended_at (TIMESTAMP)
- message_count (INTEGER)
- corrections_count (INTEGER)
```

#### `messages`
Messaggi della conversazione.

```sql
- id (UUID, PK)
- conversation_id (UUID, FK → conversations)
- role (ENUM: user/assistant)
- content (TEXT)
- corrections (JSONB) → Array di correzioni
- new_words (JSONB) → Array di nuove parole
- created_at (TIMESTAMP)
```

#### `vocabulary`
Parole apprese dall'utente.

```sql
- id (UUID, PK)
- user_id (UUID, FK → auth.users)
- word (VARCHAR)
- translation (VARCHAR)
- language (VARCHAR)
- context (TEXT)
- mastery_level (INTEGER 0-5)
- learned_at (TIMESTAMP)
```

---

## 🔄 Flusso Dati

### 1. Registrazione Utente

```
User → Signup Page → Supabase Auth → Creates auth.users
                                   ↓
                            Redirect to Onboarding
                                   ↓
                      Onboarding creates user_profiles
                                   ↓
                            Redirect to Dashboard
```

### 2. Conversazione AI

```
User → Seleziona Scenario → Crea conversation in DB
                                   ↓
                          User invia messaggio
                                   ↓
                      Salva message (role: user)
                                   ↓
                    Chiama /api/chat con conversation history
                                   ↓
                    /api/chat → OpenAI GPT-3.5-turbo
                                   ↓
                    OpenAI risponde con:
                    • Messaggio conversazionale
                    • Correzioni (se presenti)
                    • Nuove parole (se presenti)
                                   ↓
                    Salva message (role: assistant)
                                   ↓
                    Salva nuove parole in vocabulary
                                   ↓
                    Aggiorna statistiche user_profile
                                   ↓
                          Display in UI
```

### 3. Tracking Progressi

```
Ogni conversazione:
  ↓
Update conversation stats (message_count, corrections_count)
  ↓
Update user_profile (total_conversations, total_words_learned)
  ↓
Check streak: se praticato oggi dopo 1+ giorno → incrementa
  ↓
Save to daily_stats per analytics
```

---

## 🎨 Struttura Frontend

### State Management (Zustand)

#### `useUserStore`
```typescript
{
  user: User | null,
  profile: UserProfile | null,
  isLoading: boolean,
  setUser, setProfile, logout
}
```

#### `useConversationStore`
```typescript
{
  messages: Message[],
  isLoading: boolean,
  currentScenario: string | null,
  addMessage, setMessages, clearConversation
}
```

### Componenti UI Riutilizzabili

- `Button` - Pulsante con varianti (primary, secondary, outline, etc.)
- `Input` - Input field con label ed errori
- `Card` - Container con shadow e hover
- `Badge` - Etichette colorate
- `Progress` - Barra di progresso
- `Navigation` - Barra di navigazione responsive

### Protected Routes

Tutte le pagine autenticate usano `<ProtectedRoute>` che:
1. Verifica sessione Supabase
2. Carica user profile
3. Redirect a `/auth/login` se non autenticato
4. Mostra spinner durante il caricamento

---

## 🤖 Integrazione AI (OpenAI)

### Prompt Engineering

L'AI riceve un system prompt che definisce:

```
- Ruolo: "You are a friendly language tutor"
- Scenario: descrizione del contesto
- Livello studente: beginner/intermediate/advanced
- Compiti:
  1. Conversazione naturale
  2. Identificare errori
  3. Fornire correzioni
  4. Evidenziare nuovo vocabolario

- Formato output richiesto:
  RESPONSE: [messaggio conversazionale]
  CORRECTIONS: [lista correzioni]
  NEW_WORDS: [lista parole nuove]
```

### Parsing Risposta AI

La funzione `parseAIResponse()` estrae:

1. **Messaggio principale** (RESPONSE section)
2. **Correzioni** (CORRECTIONS section)
   - Original: testo errato
   - Corrected: testo corretto
   - Explanation: spiegazione in italiano
   - Type: grammar/vocabulary/spelling
3. **Nuove parole** (NEW_WORDS section)
   - Word: parola nuova
   - Translation: traduzione italiana
   - Context: come si usa

---

## 🔐 Sicurezza

### Row Level Security (RLS)

Tutte le tabelle hanno RLS attivato:

```sql
-- Esempio: user_profiles
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);
```

Gli utenti possono accedere **solo ai propri dati**.

### API Keys

- **Supabase anon key**: sicura da esporre nel frontend (RLS la protegge)
- **OpenAI API key**: **MAI** esporre nel frontend, solo in API routes server-side

### Best Practices

1. ✅ Validazione input utente
2. ✅ Sanitizzazione query SQL (Supabase lo fa automaticamente)
3. ✅ Rate limiting (da implementare per OpenAI)
4. ✅ CORS configurato correttamente
5. ✅ HTTPS obbligatorio in produzione (Vercel lo gestisce)

---

## 📈 Scalabilità

### Performance Optimizations

1. **Database Indexes** su colonne frequenti (user_id, conversation_id)
2. **Pagination** per liste lunghe (conversazioni, vocabolario)
3. **Lazy loading** dei componenti pesanti
4. **Image optimization** con Next.js Image component
5. **Caching** delle risposte API (da implementare)

### Limiti Attuali (Free Tier)

| Servizio | Limite | Quando raggiunto |
|----------|--------|------------------|
| Supabase DB | 500 MB | ~50,000 conversazioni |
| Vercel Bandwidth | 100 GB/mese | ~1,000 utenti attivi |
| OpenAI Rate | 3 req/min (free) | Implementare queue |

### Come Scalare

1. **Database:**
   - Upgrade a Supabase Pro ($25/mese)
   - Archiviare conversazioni vecchie (>30 giorni)
   - Implementare caching Redis

2. **OpenAI:**
   - Implementare rate limiting lato client
   - Queue system per gestire picchi
   - Fallback su GPT-3.5 se GPT-4 troppo costoso

3. **Hosting:**
   - Upgrade a Vercel Pro ($20/mese)
   - CDN per asset statici
   - Serverless functions ottimizzate

---

## 🧪 Testing Strategy

### Test Consigliati (Da Implementare)

1. **Unit Tests**
   - `lib/openai.ts` - Parsing risposte AI
   - `lib/utils.ts` - Helper functions
   - Store Zustand

2. **Integration Tests**
   - API routes (`/api/chat`)
   - Supabase queries
   - Autenticazione flow

3. **E2E Tests**
   - Registrazione → Onboarding → Dashboard
   - Conversazione completa
   - Aggiornamento settings

### Tools Consigliati

- **Jest** - Unit testing
- **React Testing Library** - Component testing
- **Playwright** - E2E testing
- **Supabase Local** - Database testing locale

---

## 🚀 CI/CD Pipeline

### Setup Consigliato

```
GitHub Actions:

1. On push to main:
   - Run linter (ESLint)
   - Run type check (TypeScript)
   - Run tests (Jest)
   - Build Next.js

2. If tests pass:
   - Deploy to Vercel (production)

3. On PR:
   - Deploy to Vercel (preview)
   - Run tests
```

---

## 📊 Monitoring & Analytics

### Metriche Chiave da Tracciare

1. **Business Metrics**
   - Nuovi utenti/giorno
   - Retention rate (day 1, day 7, day 30)
   - Conversazioni per utente
   - Streak medio

2. **Technical Metrics**
   - API latency (OpenAI)
   - Database query time
   - Error rate
   - Uptime

3. **Cost Metrics**
   - OpenAI tokens utilizzati
   - Supabase bandwidth
   - Vercel function invocations

### Tools Consigliati

- **Vercel Analytics** (gratis)
- **Supabase Logs**
- **Plausible Analytics** (GDPR-compliant, €9/mese)
- **Sentry** (error tracking)

---

## 🔄 Future Enhancements

### Roadmap Suggerita

#### Phase 1 - MVP ✅
- [x] Autenticazione
- [x] Conversazioni AI
- [x] Correzioni real-time
- [x] Dashboard base
- [x] Scenari predefiniti

#### Phase 2 - Growth 🚧
- [ ] Notifiche push (remind to practice)
- [ ] Spaced repetition per vocabolario
- [ ] Pronunciation feedback (speech-to-text)
- [ ] Achievement badges avanzati
- [ ] Social features (share streak)

#### Phase 3 - Monetization 💰
- [ ] Freemium model (limite conversazioni/giorno)
- [ ] Stripe integration
- [ ] Premium scenarios
- [ ] 1-on-1 tutor sessions (human)
- [ ] Referral program

#### Phase 4 - Scale 📈
- [ ] Mobile app (React Native)
- [ ] Offline mode
- [ ] Multi-language support (UI)
- [ ] AI voice conversations
- [ ] Group learning features

---

## 📞 Contribuire

Per contribuire al progetto:

1. Segui le convenzioni di codice (ESLint + Prettier)
2. Crea branch per nuove feature (`feature/nome-feature`)
3. Scrivi test per nuove funzionalità
4. Aggiorna documentazione se necessario
5. Fai pull request con descrizione chiara

---

**Documentazione tecnica - LinguaAI v1.0**
