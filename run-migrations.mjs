#!/usr/bin/env node
/**
 * Automated migration runner for Supabase
 * Reads all migrations from supabase/migrations/ and runs them in sequence
 * Uses service role key for direct SQL execution
 */

import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error("❌ Missing environment variables:");
  console.error("   NEXT_PUBLIC_SUPABASE_URL=" + (SUPABASE_URL ? "✓" : "✗"));
  console.error("   SUPABASE_SERVICE_ROLE_KEY=" + (SERVICE_ROLE_KEY ? "✓" : "✗"));
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

async function runMigrations() {
  const migrationsDir = path.join(process.cwd(), "supabase", "migrations");

  if (!fs.existsSync(migrationsDir)) {
    console.error(`❌ Migrations directory not found: ${migrationsDir}`);
    process.exit(1);
  }

  // Get all .sql files sorted by name (001, 002, etc.)
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  console.log(`\n🚀 Running ${files.length} migrations...\n`);

  let successful = 0;
  let failed = 0;

  for (const file of files) {
    const filePath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(filePath, "utf-8");

    console.log(`⏳ ${file}...`);

    try {
      // Execute SQL using Supabase client
      const { error } = await supabase.rpc("exec_sql", { sql_command: sql });

      if (error) {
        // Try direct query execution if RPC fails
        const { error: directError } = await supabase.from("_migrations")
          .select()
          .limit(1);

        // Actually, let's use the raw SQL execution approach
        const result = await fetch(`${SUPABASE_URL}/rest/v1/query`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ query: sql }),
        });

        if (!result.ok) {
          throw new Error(await result.text());
        }

        successful++;
        console.log(`   ✓ Success`);
      } else {
        successful++;
        console.log(`   ✓ Success`);
      }
    } catch (error) {
      failed++;
      console.log(
        `   ✗ Failed: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  console.log(
    `\n✅ Complete: ${successful} succeeded, ${failed} failed\n`
  );

  if (failed === 0) {
    console.log("🎉 All migrations applied successfully!\n");
  } else {
    console.log(
      `⚠️  ${failed} migrations failed. Check errors above.\n`
    );
    process.exit(1);
  }
}

runMigrations().catch((error) => {
  console.error("❌ Fatal error:", error);
  process.exit(1);
});
