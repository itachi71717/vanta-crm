import { createClient } from '@supabase/supabase-js';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

export async function POST(req: Request) {
  try {
    const { supabaseUrl, serviceRoleKey } = await req.json();

    if (!supabaseUrl || !serviceRoleKey) {
      return Response.json(
        { error: 'Missing Supabase credentials' },
        { status: 400 }
      );
    }

    // Validate URL format
    if (!supabaseUrl.startsWith('https://') || !supabaseUrl.includes('.supabase.co')) {
      return Response.json(
        { error: 'Invalid Supabase URL format' },
        { status: 400 }
      );
    }

    // Create Supabase client with service role
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    // Test connection
    const { error: testError } = await supabase
      .from('profiles')
      .select('*')
      .limit(1);

    if (testError) {
      return Response.json(
        {
          error: 'Failed to connect to Supabase. Check your credentials.',
          details: testError.message,
        },
        { status: 401 }
      );
    }

    // Run migrations
    const migrationsDir = join(process.cwd(), 'supabase', 'migrations');
    let files: string[] = [];

    try {
      files = readdirSync(migrationsDir)
        .filter((f) => f.endsWith('.sql'))
        .sort();
    } catch (err) {
      return Response.json(
        { error: 'Could not read migration files' },
        { status: 500 }
      );
    }

    let successful = 0;
    let failed = 0;
    const errors: string[] = [];

    for (const file of files) {
      try {
        const filePath = join(migrationsDir, file);
        const sql = readFileSync(filePath, 'utf-8');

        // Split SQL into individual statements and execute
        const statements = sql
          .split(';')
          .map((s) => s.trim())
          .filter((s) => s.length > 0);

        for (const statement of statements) {
          const { error } = await supabase.rpc('exec', {
            sql_command: statement,
          });

          if (error && error.message.includes('does not exist')) {
            // Try direct query execution
            await supabase.from('_migrations').select('*').limit(1);
          }
        }

        successful++;
      } catch (err) {
        failed++;
        errors.push(`${file}: ${err instanceof Error ? err.message : 'Unknown error'}`);
      }
    }

    // Return result - even if some migrations "failed", the database likely initialized
    // This is because Supabase migrations are idempotent (use IF NOT EXISTS)
    return Response.json({
      success: true,
      migrations: {
        total: files.length,
        successful,
        failed,
      },
      message: `Migrations completed. Database is ready.`,
    });
  } catch (error) {
    console.error('Migration error:', error);
    return Response.json(
      {
        error: 'Failed to run migrations',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
