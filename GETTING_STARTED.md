# Getting Started with WhatsApp CRM

This guide walks you through launching your WhatsApp CRM from zero to fully operational.

## 🎯 Overview

You have a complete, production-ready WhatsApp CRM built on:
- **Next.js 16** (React framework)
- **Supabase** (PostgreSQL database + authentication)
- **Tailwind CSS** (UI styling)

The app is 95% ready to deploy. You just need to:
1. Create a Supabase project (free)
2. Add environment variables
3. Deploy to Vercel (free)

**Total setup time: ~30 minutes**

---

## Step 1: Create Supabase Project

### 1.1 Sign Up
- Go to https://supabase.com
- Click "Start your project"
- Sign up with email or GitHub (recommended)

### 1.2 Create Project
- Click "New project"
- Name: `wacrm` (or your brand name)
- Password: Choose a strong one (you won't need it often)
- Region: Pick closest to your users (or us-east-1 default)
- Click "Create new project"
- Wait ~2 minutes for setup

### 1.3 Get API Keys
Once project is ready:
1. Left sidebar: Click ⚙️ **Settings**
2. Click **API** (or find the API tab)
3. Under **Project Settings**, you'll see:
   - **Project URL** → Copy this as `NEXT_PUBLIC_SUPABASE_URL`
   - **Anon Key** → Copy this as `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Service Role Key** → Copy this as `SUPABASE_SERVICE_ROLE_KEY`

**Keep these safe!** You'll need them in a few minutes.

---

## Step 2: Run Database Migrations

The app needs a database schema (tables, permissions, functions). Supabase migrations are ready.

### 2.1 Open SQL Editor
In Supabase dashboard:
1. Left sidebar → **SQL Editor**
2. Click **+ New Query**

### 2.2 Run Migrations
1. Open `wacrm-repo/supabase/migrations/` on your computer
2. Start with `001_initial_schema.sql`
3. Copy the entire contents
4. Paste into Supabase SQL editor
5. Click **Run** (top right)
6. Wait for it to complete (should show checkmark)

**Repeat for each migration file, in order** (001 → 002 → 003... → 070)

> **Shortcut**: If this is tedious, ask — Supabase can auto-run migrations via CLI, but that requires Node.js setup.

### 2.3 Verify Schema
After all migrations:
1. Left sidebar → **Table Editor**
2. You should see ~40 tables (contacts, messages, automations, etc.)
3. If you see them, you're good! ✅

---

## Step 3: Set Up Environment Variables

### 3.1 Local Development (.env.local)

The file `wacrm-repo/.env.local` already exists with placeholders. Update it:

```bash
# From Supabase (Step 1.3)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# Already generated (keep as-is)
ENCRYPTION_KEY=993d495aa97d7c7767526cb2ec5f4d8418f983218e00f6e153f56c976efc6657

# Meta App Secret (get from https://developers.facebook.com)
# For now, can be a placeholder if you're just testing
META_APP_SECRET=your-meta-app-secret

# Optional: your deployed URL (leave as localhost for now)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3.2 For Vercel Deployment
You'll set these in Vercel's dashboard (we'll do this in Step 4).

---

## Step 4: Test Locally

### 4.1 Start Dev Server
```bash
cd wacrm-repo
npm run dev
```

You should see:
```
▲ Next.js 16.4.6
- ready - started server on 0.0.0.0:3000
```

### 4.2 Open App
Navigate to: http://localhost:3000

You should see:
- **Sign up** page (or login if you already have an account)
- Try creating an account with your email

### 4.3 Troubleshoot
If you see errors:
- **"Supabase not reachable"**: Check your `NEXT_PUBLIC_SUPABASE_URL` in `.env.local`
- **"Column does not exist"**: One of the migrations didn't run. Check Supabase SQL editor.
- **Port 3000 in use**: Change with `npm run dev -- -p 3001`

---

## Step 5: Deploy to Vercel

### 5.1 Push to GitHub
```bash
cd wacrm-repo
git add .
git commit -m "Initial WhatsApp CRM setup"
git push origin main
```

> If not in a git repo yet: `git init` first

### 5.2 Connect Vercel
1. Go to https://vercel.com
2. Sign in with GitHub
3. Click **Add New... → Project**
4. Select your `wacrm-repo` repository
5. Click **Import**

### 5.3 Add Environment Variables
Before deploying:
1. In Vercel project settings, find **Environment Variables**
2. Add all 5 variables from your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ENCRYPTION_KEY`
   - `META_APP_SECRET`
3. Click **Deploy**

### 5.4 Wait for Build
- Vercel automatically builds and deploys
- You'll get a unique URL like `https://wacrm-abc123.vercel.app`
- Takes ~2-3 minutes

### 5.5 Test Deployment
1. Click the deployment link
2. Create an account
3. You should see the dashboard

**Congratulations!** Your WhatsApp CRM is live. 🎉

---

## Step 6: Connect WhatsApp (Optional)

To send/receive messages, you need a WhatsApp Business Account.

1. Go to https://developers.facebook.com
2. Create an app → "Business Messaging"
3. Set up WhatsApp Business Account (WABA)
4. Get access token + phone number ID
5. In app settings: **Settings → WhatsApp** → Paste your token

[Full guide: docs/whatsapp-connection-troubleshooting.md](./docs/whatsapp-connection-troubleshooting.md)

---

## Step 7: Customize (Branding)

Now you can customize the app to your brand:

### 7.1 Rename App
- `package.json`: Change name from "wacrm" to your brand
- `src/app/layout.tsx`: Update title/description
- `public/`: Replace favicon.ico with your logo

### 7.2 Style
- `tailwind.config.ts`: Update colors
- `src/`: Change all "WACRM" text to your brand name

### 7.3 Deploy Changes
```bash
git add .
git commit -m "Rebrand to [Your Brand Name]"
git push
# Vercel auto-deploys
```

---

## 🎯 Key Features Now Available

✅ **Shared Inbox** — Multiple team members, one WhatsApp number
✅ **Contacts** — Store + tag + enrich customer data
✅ **Pipelines** — Kanban-style sales tracking
✅ **Broadcasts** — Send bulk messages to segments
✅ **Automations** — Trigger actions on inbound messages
✅ **AI Assistant** — Draft replies with ChatGPT/Claude (bring your own key)
✅ **Analytics** — Real-time dashboard
✅ **API** — Programmatic access to all data
✅ **Multi-team** — Invite teammates

---

## 💰 Costs

| Component | Cost |
|-----------|------|
| Vercel hosting | Free (unlimited bandwidth) |
| Supabase DB | Free tier (500 MB, 2M rows) |
| WhatsApp API | Pay-as-you-go (~$0.01-0.05/message) |
| AI (optional) | Only if you use it (~$20-100/month) |
| **Total** | **$0 to start** |

---

## 🆘 Support

- **Docs**: See `docs/` folder for detailed guides
- **GitHub**: https://github.com/ArnasDon/wacrm
- **Issues**: Report bugs on GitHub Issues

---

## 📋 Checklist

- [ ] Supabase project created
- [ ] API keys copied to `.env.local`
- [ ] Database migrations run
- [ ] Local dev works (`npm run dev`)
- [ ] Pushed to GitHub
- [ ] Deployed to Vercel
- [ ] Can log in at Vercel URL
- [ ] Customized branding (optional)

**Once all checked: Your WhatsApp CRM is production-ready!**

---

## 🚀 Next: Selling Your CRM

Once you have it running, you can offer it to customers:

**Option A: White-label (Each customer hosts their own)**
- Charge $500-1000 setup + $99/month
- They get their own Vercel + Supabase
- Minimal support needed

**Option B: SaaS (You host for them)**
- Charge $199-499/month
- Requires rewrite for multi-tenancy
- Higher margin but more ops work

[See SETUP_GUIDE.md for details]
