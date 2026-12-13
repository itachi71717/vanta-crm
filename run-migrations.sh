#!/bin/bash
# Run all Supabase migrations via psql

set -e

SUPABASE_URL="${NEXT_PUBLIC_SUPABASE_URL}"
SERVICE_ROLE_KEY="${SUPABASE_SERVICE_ROLE_KEY}"

if [ -z "$SUPABASE_URL" ] || [ -z "$SERVICE_ROLE_KEY" ]; then
  echo "❌ Missing environment variables"
  echo "   Load .env.local first: source .env.local"
  exit 1
fi

# Extract host from SUPABASE_URL (https://xxxxx.supabase.co → xxxxx.supabase.co)
SUPABASE_HOST=$(echo "$SUPABASE_URL" | sed 's|https://||' | sed 's|/$||')

# PostgreSQL connection string
export PGPASSWORD="$SERVICE_ROLE_KEY"
DB_HOST="$SUPABASE_HOST"
DB_USER="postgres"
DB_NAME="postgres"

echo ""
echo "🚀 Running migrations..."
echo "   Host: $DB_HOST"
echo ""

MIGRATIONS_DIR="supabase/migrations"
MIGRATION_COUNT=$(find "$MIGRATIONS_DIR" -name "*.sql" | wc -l)

echo "📊 Found $MIGRATION_COUNT migrations"
echo ""

SUCCESSFUL=0
FAILED=0

for MIGRATION in $(ls -1 "$MIGRATIONS_DIR"/*.sql | sort); do
  FILENAME=$(basename "$MIGRATION")

  echo -n "⏳ $FILENAME... "

  if psql -h "$DB_HOST" -U "$DB_USER" -d "$DB_NAME" -f "$MIGRATION" > /dev/null 2>&1; then
    echo "✓"
    ((SUCCESSFUL++))
  else
    echo "✗ FAILED"
    ((FAILED++))
  fi
done

echo ""
echo "✅ Complete: $SUCCESSFUL succeeded, $FAILED failed"
echo ""

if [ "$FAILED" -eq 0 ]; then
  echo "🎉 All migrations applied!"
else
  echo "⚠️  Some migrations failed"
  exit 1
fi
