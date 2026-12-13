# WhatsApp CRM — Reseller & White Label Guide

This guide explains how to set up and resell your WhatsApp CRM as your own branded platform.

---

## 🎯 Business Model

You have **complete flexibility** in how you resell:

### Model 1: Managed SaaS (Recommended for scaling)
- **You host everything**
- Customers sign up and go through onboarding
- Customers pay you monthly
- You pay Supabase/infrastructure costs
- **Pricing:** $99-499/month per customer
- **Margin:** 70-90% (depending on scale)

### Model 2: White-Label Self-Hosted
- **Customer hosts their own**
- You provide setup instructions
- They create their own Supabase account
- One-time $999 setup fee + $99/month support
- **Margin:** 100% (no infrastructure costs)

### Model 3: Hybrid
- Offer both options
- Customers choose based on needs

---

## 🏗️ Setup for Resale

### Step 1: Deploy Your Instance

#### Option A: Vercel (Recommended)
```bash
# Push code to GitHub
git push origin main

# Connect to Vercel
# 1. vercel.com → Import Project
# 2. Select your GitHub repo
# 3. Add environment variables
# 4. Deploy
```

Your platform URL: `https://crm-yourbrand.vercel.app`

#### Option B: Self-hosted
- Use Docker: `docker-compose up`
- Or deploy to any Node.js host (AWS, DigitalOcean, etc.)

### Step 2: Customize Branding

Navigate to **Settings → Admin Dashboard** and update:
- Platform name (e.g., "YourBrand CRM")
- Logo URL (your company logo)
- Primary color (your brand color)
- Email footer

**Files to edit:**
- `src/app/layout.tsx` — Page titles, favicons
- `public/favicon.ico` — Browser tab icon
- `src/app/(dashboard)/onboarding/page.tsx` — Onboarding copy

### Step 3: Set Your Domain

```bash
# Point your domain to Vercel
# In your domain registrar (GoDaddy, Namecheap, etc.):
# Add these DNS records:

Name: @
Type: CNAME
Value: cname.vercel-dns.com

# Then in Vercel:
# 1. Project Settings → Domains
# 2. Add your domain
# 3. Click "Verify"
```

Your platform: `https://crm.yourbrand.com`

---

## 💰 Pricing Strategy

### Starter Plan: $99/month
- Unlimited contacts
- Up to 1,000 messages/month
- 1 team member
- Basic automations

### Professional Plan: $299/month
- Everything in Starter, plus:
- Unlimited messages
- Up to 5 team members
- Advanced automations
- API access

### Enterprise: Custom
- White-label (remove our branding)
- Dedicated support
- Custom integrations
- SLA guarantee

---

## 🚀 Customer Onboarding Flow

### For Managed SaaS Model:

1. **Customer signs up** at your domain
2. **Enters Supabase credentials** (they create a free account)
3. **App auto-runs migrations** (database setup automated)
4. **WhatsApp setup form** (they add their business account)
5. **Dashboard ready** (they start using immediately)

**Total onboarding time: 5-10 minutes**

### For White-Label Model:

1. **Customer receives setup instructions**
2. **They create Supabase account**
3. **Paste Supabase keys into your app**
4. **Same auto-setup flow**

---

## 📦 What's Included Out-of-the-Box

✅ **Features**
- Shared inbox (team collaboration)
- Contact management + tags
- Sales pipelines (Kanban)
- Broadcast messaging
- No-code automations
- AI reply assistant (BYOK for OpenAI/Claude)
- Real-time dashboard
- Multi-team accounts
- REST API + MCP

✅ **Infrastructure**
- PostgreSQL database (Supabase)
- Authentication (Supabase Auth)
- Real-time updates (WebSockets)
- File storage (for media)
- RLS security (row-level)

✅ **Security**
- AES-256 encryption for tokens
- RLS policies on all tables
- CSP headers
- HSTS + secure headers
- Password hashing

---

## 🔧 Customization for Your Brand

### Quick Customizations (UI only)

1. **Change colors**
   - Edit `tailwind.config.ts`
   - Update primary color to your brand

2. **Change company name**
   - Find "WACRM" in codebase
   - Replace with your brand name
   - Update `package.json` name field

3. **Add your logo**
   - Replace `public/favicon.ico`
   - Update logo in `src/app/layout.tsx`

### Advanced Customizations

1. **Add custom fields to contacts**
   - Add columns in `supabase/migrations/`
   - Update React forms in `src/app/(dashboard)/contacts/`

2. **Custom automations**
   - Extend automation steps in database schema
   - Add new trigger types

3. **API integrations**
   - Add Zapier/Make webhooks
   - Connect to your CRM, billing system, etc.

---

## 💳 Payment Processing

### For Recurring Subscriptions

**Option 1: Stripe** (Recommended)
```bash
npm install stripe @stripe/react-stripe-js
```

Add these endpoints:
- `/api/billing/subscribe` — Create subscription
- `/api/billing/webhook` — Handle payment events
- `/api/billing/cancel` — Cancel subscription

**Option 2: Paddle, Lemonsqueezy, etc.**
- More lightweight
- Better for SaaS
- Pre-built integrations available

### Database Schema for Subscriptions
```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  plan_id TEXT,
  status TEXT ('active', 'cancelled', 'past_due'),
  current_period_end TIMESTAMPTZ,
  stripe_subscription_id TEXT,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
);
```

---

## 📊 Analytics & Monitoring

### Monitor Your Platform

**Vercel Dashboard:**
- Real-time traffic
- Error rates
- Performance metrics

**Supabase Dashboard:**
- Database usage
- Real-time queries
- Storage consumption

**Recommended 3rd party:**
- Sentry (error tracking)
- PostHog (product analytics)
- Datadog (infrastructure monitoring)

---

## 🛠️ Maintenance & Updates

### Weekly
- Monitor error logs
- Check database performance
- Review user feedback

### Monthly
- Update dependencies: `npm audit`
- Review security advisories
- Backup database (Supabase does automatic backups)

### Quarterly
- Major feature development
- Plan next version
- Pricing/plan adjustments

---

## 📞 Customer Support

### Recommended Setup

1. **Documentation Site** (Gitbook, Notion)
   - Getting started guide
   - Feature walkthroughs
   - FAQ

2. **Email Support** (help@yourdomain.com)
   - Respond within 24 hours
   - Use support ticketing system

3. **In-app Help** (optional)
   - Add help center widget (Intercom, Drift)
   - Live chat for premium customers

---

## ⚖️ Legal & Compliance

### Must-Have Documents

1. **Terms of Service**
   - Data usage policy
   - Acceptable use
   - Limitation of liability

2. **Privacy Policy**
   - What data you collect
   - How you use it
   - GDPR/CCPA compliance

3. **Data Processing Agreement (DPA)**
   - If GDPR compliance needed

### Recommendation
- Use template services: Termly, Privacypolicies.com
- Consult lawyer for your jurisdiction

---

## 🚀 Launch Checklist

- [ ] Deploy to your domain
- [ ] Update branding (name, logo, colors)
- [ ] Update email templates
- [ ] Create documentation/FAQ
- [ ] Set up support email
- [ ] Add Terms of Service & Privacy Policy
- [ ] Configure payment processing (optional)
- [ ] Test full onboarding flow as customer
- [ ] Set up monitoring/alerting
- [ ] Announce to market

---

## 💡 Marketing Tips

### Tell Your Story
- "Built for agencies that work at scale"
- "No code, no Supabase setup needed"
- "Start in 5 minutes, not hours"

### Positioning
- vs Kommo: "Open source, fully customizable"
- vs Trengo: "10x cheaper, full control"
- vs Chatwoot: "WhatsApp-first, easier onboarding"

### Launch Channels
- LinkedIn (target agencies)
- Product Hunt (indie hackers)
- Reddit (r/entrepreneur, r/SaaS)
- Twitter/X (SaaS community)
- Agency Slack communities

---

## 📈 Growth Strategy

### Year 1 Goals
- 10-20 paying customers
- $12k-24k/month revenue
- Strong product-market fit

### Year 2 Goals
- 50-100 customers
- $60k-120k/month revenue
- Dedicated support team

### Year 3+
- 200+ customers
- $240k+/month revenue
- Build enterprise features

---

## 🆘 Support & Resources

### Where to Get Help

**Documentation:**
- Original wacrm: https://wacrm.tech/docs
- Supabase: https://supabase.com/docs
- Next.js: https://nextjs.org/docs

**Community:**
- GitHub Discussions
- Supabase Discord
- Next.js Discord

**Professional Help:**
- Hire freelancer to customize
- Hire dev agency for features
- Consult with SaaS expert

---

## ✨ You're Ready to Launch!

You now have a **complete, production-ready WhatsApp CRM** that you can:
- Brand to your company
- Resell to agencies/SMBs
- Customize for specific industries
- Scale to hundreds of customers

**Start with 10 customers at $99/month = $1,000 MRR**
**Scale to 100 customers = $10,000 MRR**
**Scale to 500 customers = $50,000 MRR**

Good luck! 🚀
