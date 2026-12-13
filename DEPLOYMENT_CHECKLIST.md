# Deployment Checklist

Use this to track your deployment progress from development to production.

## ✅ Local Setup

- [x] Dependencies installed (`npm install`)
- [x] Build succeeds (`npm run build` ✓)
- [x] TypeScript compiles (zero errors ✓)
- [ ] `.env.local` created with Supabase credentials
- [ ] Database migrations run on Supabase
- [ ] Local dev starts (`npm run dev`)
- [ ] Can create account and login at http://localhost:3000

## 🔑 Supabase Setup

- [ ] Project created at supabase.com
- [ ] API keys captured:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] All 70 migrations run in SQL editor
- [ ] Database tables visible in Table Editor
- [ ] Row-level security (RLS) policies active

## 🌐 GitHub Setup

- [ ] Repository created
- [ ] Code pushed to main branch
- [ ] Remote origin set to GitHub

## 🚀 Vercel Deployment

- [ ] Vercel account created (vercel.com)
- [ ] GitHub connected to Vercel
- [ ] Project imported to Vercel
- [ ] Environment variables added:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `ENCRYPTION_KEY`
  - [ ] `META_APP_SECRET`
- [ ] Deployment successful
- [ ] Public URL accessible
- [ ] Can login at Vercel URL

## 🔐 Security Verification

- [ ] No plaintext secrets in `.env.local` (committed to git)
- [ ] `.gitignore` excludes `.env.local`
- [ ] API keys rotation ready (see docs/encryption-key-rotation.md)
- [ ] HTTPS enabled on custom domain (if using one)
- [ ] CSP headers visible in browser DevTools

## 📱 WhatsApp Setup (Optional)

- [ ] Meta Developer account created
- [ ] Meta App created
- [ ] WhatsApp Business Account (WABA) set up
- [ ] Access token obtained
- [ ] Phone number ID captured
- [ ] Webhook verified in app settings
- [ ] `META_APP_SECRET` added to environment
- [ ] Test message sent successfully

## 🎨 Branding (Optional)

- [ ] Logo added to `public/` and replaced favicon
- [ ] App name updated in `package.json`
- [ ] Title/description updated in `src/app/layout.tsx`
- [ ] Colors customized in `tailwind.config.ts`
- [ ] All "WACRM" references replaced with your brand
- [ ] Logo appears in login page
- [ ] Favicon shows correct logo in browser tab

## 📊 Testing & Verification

- [ ] Signup flow works
- [ ] Login flow works
- [ ] Dashboard loads and shows empty state
- [ ] Can navigate between pages (Inbox, Contacts, Pipelines, etc.)
- [ ] Can create a contact
- [ ] Can see real-time updates (if WhatsApp connected)
- [ ] API endpoints accessible (GET /api/v1/me)
- [ ] No console errors in browser DevTools

## 🔄 Continuous Integration

- [ ] GitHub Actions CI runs on commits (see .github/workflows/ci.yml)
- [ ] Type check passes
- [ ] Linting passes
- [ ] Build succeeds in CI

## 📦 Production Readiness

- [ ] `NEXT_PUBLIC_SITE_URL` set to your domain
- [ ] All secrets removed from code
- [ ] Database backups configured (Supabase automatic daily)
- [ ] Error monitoring set up (optional: Sentry)
- [ ] Analytics enabled (optional: Vercel Analytics)
- [ ] Rate limiting checked for API endpoints

## 🚢 Launch

- [ ] Team trained on using the app
- [ ] Documentation shared with users
- [ ] Support channel set up
- [ ] Deployment announcement ready
- [ ] Launch date set

## 💰 Post-Launch

- [ ] Upgrade Supabase tier if needed (monitor: Storage, Row count)
- [ ] Monitor Vercel analytics for performance
- [ ] Collect user feedback
- [ ] Plan v2 features
- [ ] Set up recurring backups (if self-hosted)

---

## 🎯 Deployment Commands

### Local Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

### Type Check
```bash
npm run typecheck
```

### Lint Code
```bash
npm run lint
```

### Format Code
```bash
npm run format
```

### Run Tests
```bash
npm test
```

---

## 🆘 Troubleshooting

### "Cannot find Supabase"
- Check `NEXT_PUBLIC_SUPABASE_URL` format: `https://xxxxx.supabase.co`
- Verify anon key isn't empty

### "Database table not found"
- Confirm all 70 migrations ran successfully
- Check Supabase SQL editor output for errors

### "Port 3000 already in use"
```bash
npm run dev -- -p 3001
```

### "Build fails on Vercel"
- Check environment variables are set
- Review Vercel build logs (Deployments → Failed deployment)
- Ensure Node.js version is 22+

### "Login not working"
- Check SUPABASE_SERVICE_ROLE_KEY is set
- Verify user table exists in Supabase
- Check RLS policies are enabled

---

## 📞 Quick Links

- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs
- Vercel Docs: https://vercel.com/docs
- WACRM Docs: https://wacrm.tech/docs
- GitHub Repo: https://github.com/ArnasDon/wacrm

---

## ✨ You're Done!

Once all items are checked, your WhatsApp CRM is live and ready for customers.

**What's next?**
- Customize and rebrand
- Invite your first team member
- Connect WhatsApp Business Account
- Set up automations for your business
- Offer to paying customers
