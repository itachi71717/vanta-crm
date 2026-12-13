# Vanta CRM — Twilio WhatsApp Setup Guide

## 🚀 What You Have Now

**Three-Provider Architecture:**
1. ✅ **WhatsApp Web** - QR code login (what customers see)
2. ✅ **Twilio** - Messaging backend (reliable, stable, free tier)
3. ✅ **Meta API** - Ready to implement later

---

## 📱 How It Works

**Customer Flow:**
```
Customer signs up
        ↓
Scans QR code with phone (WhatsApp Web)
        ↓
WhatsApp connected → Actually uses Twilio backend
        ↓
All messages route through Twilio (reliable)
        ↓
They see CRM with pipelines, automations, everything
```

**You:** Use for yourself right now  
**Later:** Charge customers $99-299/month subscription  

---

## 🔧 Setup Instructions

### Step 1: Get Twilio Account (Free)

1. Go to **https://www.twilio.com**
2. Click "Sign Up"
3. Create free account ($15/month free credit)
4. Verify phone number
5. Keep dashboard open

### Step 2: Get WhatsApp Sandbox Number

1. In Twilio dashboard → **Messaging** → **Try it out** → **Send a WhatsApp message**
2. Use the **Sandbox** number (provided by Twilio)
3. Copy your **Account SID** and **Auth Token** (Settings → Account)

### Step 3: Set Environment Variables

**Local (.env.local):**
```bash
WHATSAPP_PROVIDER=twilio
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_WHATSAPP_NUMBER=+1234567890
```

**Vercel (Project Settings → Environment Variables):**
Add same three variables above.

### Step 4: Configure Webhook (For Receiving Messages)

1. Twilio Dashboard → **Messaging** → **Settings**
2. Set **Status Callback URL:**
   ```
   https://your-domain.com/api/whatsapp/webhook
   ```
3. Set **Request URL (Incoming Messages):**
   ```
   https://your-domain.com/api/whatsapp/webhook
   ```
4. Save

### Step 5: Test It

1. Navigate to your app
2. Click "Scan QR Code" on onboarding
3. Scan with your phone
4. Test sending/receiving messages

---

## 💰 Pricing Structure

**Twilio WhatsApp Rates:**
- Inbound messages: **FREE**
- Outbound messages: **$0.0079 - $0.0263** per message (varies by country)
- Free tier gives: **$15/month credit** (covers ~1,900 messages)

**Your Subscription Model:**
- Starter: **$99/month** (includes up to 1,500 messages)
- Professional: **$299/month** (includes up to 5,000 messages)
- Overage: $0.005 per message after limit

**Your Margins:**
- Starter customer using 500 messages/month: Profit **$94/month**
- Professional customer using 2,000 messages/month: Profit **$270/month**

---

## 🎯 Key Features Working

- ✅ Shared inbox (team collaboration)
- ✅ Contacts management
- ✅ Sales pipelines (Kanban)
- ✅ Deals & value tracking
- ✅ Automations & workflows
- ✅ Broadcasts
- ✅ Real-time dashboard
- ✅ Message templates
- ✅ Media support (images, documents, audio)
- ✅ Multi-user with roles

---

## 🔄 Switching Providers

### To Use WhatsApp Web (Free, Less Stable):
```
WHATSAPP_PROVIDER=whatsapp-web
```
No other config needed.

### To Use Meta Official API (Paid, Most Stable):
```
WHATSAPP_PROVIDER=meta-api
# Configure Meta credentials when implemented
```

---

## 🚨 Troubleshooting

**"Twilio not connected"**
- Check environment variables are set
- Verify credentials in Twilio dashboard
- Make sure free tier credit hasn't run out

**Messages not receiving**
- Confirm webhook URL is set in Twilio
- Check webhook is POST to `/api/whatsapp/webhook`
- Verify auth headers (Twilio signs requests)

**QR code not scanning**
- Use same phone number Twilio sandbox is configured for
- Scan must be done within WhatsApp app
- If using sandbox, only specific numbers work (from Twilio)

---

## 📊 Cost Calculator

**At 100 customers (Starter plan $99/month):**
- Revenue: $9,900/month
- Twilio costs: ~$300-500/month
- **Your profit: $9,400-9,600/month**

**At 500 customers (Mix of Starter + Professional):**
- Revenue: ~$60,000/month
- Twilio costs: ~$2,000-3,000/month
- **Your profit: ~$57,000-58,000/month**

---

## 🎉 You're Ready!

1. Set up Twilio account
2. Add environment variables
3. Test locally: `npm run dev`
4. Deploy to Vercel
5. Start onboarding customers

**Everything else is already built. All CRM features work. Just plug in Twilio credentials and go.** 🚀
