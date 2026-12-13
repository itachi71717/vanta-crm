# How to Run Database Migrations

We've split all 70 migrations into **3 manageable batches**. Run them one by one:

## 📋 Prerequisites
- You have your Supabase project open
- You've already run: `001_initial_schema.sql` ✓

## ⏱️ Time Required
- **5-10 minutes total** (3 batches × 2-3 minutes each)
- Each batch takes ~2-3 seconds to execute

---

## 🚀 Batch 1: Migrations 002-023

**File:** `BATCH_1_migrations_001_to_023.sql`

### Steps:
1. Open your Supabase project
2. Go to **SQL Editor** (left sidebar)
3. Click **+ New Query**
4. Open the file: `BATCH_1_migrations_001_to_023.sql`
   - Right-click file → Open with → Text Editor → Copy all contents
5. Paste the entire SQL into Supabase SQL Editor
6. Click **Run** (top right, blue button)
7. Wait for completion (should see checkmark ✓)
8. Watch for any errors in the results panel

**Expected time:** ~2-3 seconds

---

## 🚀 Batch 2: Migrations 024-046

**File:** `BATCH_2_migrations_024_to_046.sql`

### Steps:
1. In same Supabase project
2. Click **+ New Query** again
3. Copy all contents from `BATCH_2_migrations_024_to_046.sql`
4. Paste into new Supabase query
5. Click **Run**
6. Wait for completion ✓

**Expected time:** ~2-3 seconds

---

## 🚀 Batch 3: Migrations 047-070

**File:** `BATCH_3_migrations_047_to_070.sql`

### Steps:
1. Click **+ New Query** again
2. Copy all contents from `BATCH_3_migrations_047_to_070.sql`
3. Paste into Supabase
4. Click **Run**
5. Wait for completion ✓

**Expected time:** ~2-3 seconds

---

## ✅ Verification

After all 3 batches complete:

1. Left sidebar → **Table Editor**
2. You should see ~40 tables including:
   - `profiles`
   - `contacts`
   - `conversations`
   - `messages`
   - `automations`
   - `broadcasts`
   - `pipelines`
   - `deals`
   - `flows`
   - etc.

3. If you see these tables → **All migrations succeeded!** 🎉

---

## ❌ Troubleshooting

### "Syntax error in SQL statement"
- Some SQL formatting issues might occur
- Copy the error message
- Usually it's a minor syntax issue - try running individual migration files instead

### "Permission denied"
- Make sure you're using the **Service Role Key** (not Anon Key)
- Check `.env.local` → `SUPABASE_SERVICE_ROLE_KEY`

### Still having issues?
- Run migrations individually:
  - `supabase/migrations/001_initial_schema.sql`
  - `supabase/migrations/002_pipelines_enhancements.sql`
  - etc.

---

## 🎯 Next Steps (After Migrations Complete)

1. ✓ Migrations done
2. Run the app locally: `npm run dev`
3. Create account at http://localhost:3000
4. Test dashboard loads
5. Deploy to Vercel

---

## 📂 File Locations

- Batch 1: `BATCH_1_migrations_001_to_023.sql` (151 KB)
- Batch 2: `BATCH_2_migrations_024_to_046.sql` (94 KB)
- Batch 3: `BATCH_3_migrations_047_to_070.sql` (92 KB)

All in the root of `wacrm-repo/`

---

**Total Setup Time Remaining: ~10 minutes**
