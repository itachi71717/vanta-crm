#!/usr/bin/env node
/**
 * Direct PostgreSQL migration runner
 * Connects to Supabase's PostgreSQL and executes migrations
 */

const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");
const { promisify } = require("util");

const execAsync = promisify(exec);

// Load .env.local
const envPath = path.join(__dirname, ".env.local");
if (!fs.existsSync(envPath)) {
  console.error("❌ .env.local not found");
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, "utf-8");
const env = {};
envContent.split("\n").forEach((line) => {
  const match = line.match(/^([A-Z_]+)=(.+)$/);
  if (match) {
    env[match[1]] = match[2];
  }
});

const SUPABASE_URL = env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error("❌ Missing in .env.local:");
  console.error("   NEXT_PUBLIC_SUPABASE_URL=" + (SUPABASE_URL ? "✓" : "✗"));
  console.error("   SUPABASE_SERVICE_ROLE_KEY=" + (SERVICE_ROLE_KEY ? "✓" : "✗"));
  process.exit(1);
}

// Extract host from URL
const hostMatch = SUPABASE_URL.match(/https:\/\/([^.]+)/);
const projectId = hostMatch ? hostMatch[1] : null;
const dbHost = `${projectId}.supabase.co`;

console.log(`\n🔗 Connecting to PostgreSQL at ${dbHost}...\n`);

async function runMigrations() {
  const migrationsDir = path.join(__dirname, "supabase", "migrations");

  if (!fs.existsSync(migrationsDir)) {
    console.error(`❌ Migrations directory not found: ${migrationsDir}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  console.log(`🚀 Running ${files.length} migrations\n`);

  let successful = 0;
  let failed = 0;
  const errors = [];

  // Set password in environment for psql
  process.env.PGPASSWORD = SERVICE_ROLE_KEY;

  for (const file of files) {
    const filePath = path.join(migrationsDir, file);

    process.stdout.write(`⏳ ${file}... `);

    try {
      // Run psql with the migration file
      await execAsync(
        `psql -h ${dbHost} -U postgres -d postgres -f "${filePath}"`,
        { maxBuffer: 10 * 1024 * 1024 }
      );

      successful++;
      console.log("✓");
    } catch (error) {
      failed++;
      const errorMsg = error instanceof Error ? error.message : String(error);
      errors.push(`${file}: ${errorMsg.substring(0, 150)}`);
      console.log("✗");
    }
  }

  console.log(
    `\n✅ Complete: ${successful}/${files.length} migrations succeeded\n`
  );

  if (errors.length > 0 && errors.length <= 5) {
    console.log("⚠️  Errors:\n");
    errors.forEach((e) => console.log(`   ${e}\n`));
  }

  if (failed === 0) {
    console.log("🎉 All migrations applied successfully!\n");
    process.exit(0);
  } else {
    console.log(
      `\n⚠️  ${failed} migrations failed.\n` +
        "   Make sure psql is installed and in PATH:\n" +
        "   https://www.postgresql.org/download/\n"
    );
    process.exit(1);
  }
}

runMigrations();
