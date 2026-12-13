# WhatsApp CRM — Setup & Deployment Guide

## ✅ What's Ready

- **Build**: Next.js 16 app compiles successfully
- **Dependencies**: All 654 npm packages installed
- **Database Migrations**: 70+ migrations ready to run (fully normalized schema)
- **Features Built In**:
  - Shared inbox (team collaboration)
  - Contacts + tags + custom fields + CSV import
  - Sales pipelines (Kanban view)
  - Broadcasts with Meta templates + delivery tracking
  - No-code automations (triggers, conditions, actions)
  - AI reply assistant (bring-your-own OpenAI/Anthropic key)
  - Knowledge base (FAQ/docs with semantic search)
  - Real-time dashboard
  - Team accounts + role-based access
  - REST API v1 (public with API keys)
  - MCP server (Claude integration)
  
## ⚙️ What You Need to Connect

### 1. **Supabase** (Database + Auth)
   - Create free account: https://supabase.com
   - Create a new project (PostgreSQL)
   - Get these from Project Settings → API:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
   - Run migrations (Supabase SQL editor)
   - Cost: Free tier for MVP (500 MB storage, 2M rows)

### 2. **WhatsApp Business Account** (Optional for local dev)
   - Register at Meta for Developers
   - Create a Meta App
   - Get: `META_APP_SECRET` (required for webhooks)
   - Connect WhatsApp Business Account (WABA)
   - For local dev: Set `WHATSAPP_TEMPLATES_DRY_RUN=true` to skip real Meta calls

### 3. **Encryption Key** (Already Generated)
   - `.env.local` already has: `ENCRYPTION_KEY=993d495aa97...`
   - This encrypts WhatsApp tokens

## 🚀 Deployment Options

### Option A: Vercel (Recommended — Free Hosting)
1. Push repo to GitHub
2. Connect to Vercel (auto-detects Next.js)
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push
5. Cost: Free tier covers MVP

### Option B: Self-Hosted (Docker)
- `docker-compose up` (uses Supabase Cloud, runs app locally)
- Dockerfile already included

### Option C: Traditional VPS
- Build: `npm run build`
- Start: `npm start`
- Requires Node 22+

## 🔧 Local Development

### Start Dev Server
```bash
npm run dev
# Opens http://localhost:3000
```

### Environment (.env.local)
Currently set up with:
- Encryption key ✓
- Supabase placeholders (fill in)
- Meta App Secret placeholder (fill in)
- Dry-run mode enabled (no real Meta calls)

### First-Time Setup
1. Create Supabase project
2. Paste credentials into `.env.local`
3. Run migrations in Supabase SQL editor (copy from `supabase/migrations/*.sql`)
4. Run `npm run dev`
5. Create account at `/signup`

## 📦 What's in the Box

```
wacrm-repo/
├── src/
│   ├── app/              # Next.js routes + UI
│   ├── lib/              # Utilities, database, auth
│   └── i18n/             # Translations (en, pt, es, ko)
├── supabase/
│   ├── migrations/       # 70 database schemas
│   └── config.toml       # Supabase CLI config
├── public/               # Static assets
├── mcp-server/           # Claude MCP integration
└── docs/                 # Feature documentation
```

## 🛠️ Build Status

| Component | Status | Notes |
|-----------|--------|-------|
| TypeScript compilation | ✅ | Zero errors |
| Next.js build | ✅ | 55 pages pre-rendered |
| Database schemas | ✅ | 70 migrations ready |
| Environment | ⚠️ | Needs Supabase credentials |
| Supabase auth | ⚠️ | Blocked until DB configured |

## 🎯 Next Steps

1. **Create Supabase project** → Get API keys
2. **Update `.env.local`** with real credentials
3. **Run migrations** in Supabase SQL editor
4. **npm run dev** → Test locally
5. **Push to GitHub** → Deploy to Vercel

## 💰 Estimated Monthly Cost (MVP)

| Service | Free Tier | Cost |
|---------|-----------|------|
| Vercel | ✅ | $0 |
| Supabase | ✅ | $0 |
| OpenAI API (optional) | — | $20-100 (pay-as-you-go) |
| **Total** | | **$0-100** |

## 🔐 Security Notes

- WhatsApp tokens encrypted with AES-256-GCM
- Row-level security (RLS) on Supabase
- API keys hashed in database
- No plaintext secrets in code
- CSP headers configured
- HSTS + X-Frame-Options enabled

## 📞 Support

- Docs: https://wacrm.tech/docs
- GitHub: https://github.com/ArnasDon/wacrm
- Comparisons: https://wacrm.tech/alternatives
