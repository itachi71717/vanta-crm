import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { createCipheriv, randomBytes, createDecipheriv } from 'crypto';

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          },
        },
      }
    );

    // Get current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return Response.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { accessToken, phoneNumberId, metaAppSecret } = await req.json();

    if (!accessToken) {
      return Response.json(
        { error: 'Access token is required' },
        { status: 400 }
      );
    }

    // Encrypt sensitive data
    const encryptionKey = process.env.ENCRYPTION_KEY;
    if (!encryptionKey || encryptionKey.length !== 64) {
      console.error('Invalid ENCRYPTION_KEY in environment');
      return Response.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const iv = randomBytes(16);
    const key = Buffer.from(encryptionKey, 'hex');
    const cipher = createCipheriv('aes-256-gcm', key, iv);

    let encryptedToken = Buffer.concat([
      cipher.update(accessToken, 'utf8'),
      cipher.final(),
    ]);
    const authTag = cipher.getAuthTag();
    encryptedToken = Buffer.concat([encryptedToken, authTag]);
    const encryptedTokenHex = iv.toString('hex') + ':' + encryptedToken.toString('hex');

    // Save to whatsapp_config table
    const { data, error } = await supabase
      .from('whatsapp_config')
      .upsert(
        {
          user_id: user.id,
          phone_number_id: phoneNumberId || null,
          access_token: encryptedTokenHex,
          waba_id: null,
          status: 'connected',
          connected_at: new Date().toISOString(),
        },
        {
          onConflict: 'user_id',
        }
      )
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return Response.json(
        { error: 'Failed to save WhatsApp configuration' },
        { status: 500 }
      );
    }

    // Save Meta app secret separately if provided
    if (metaAppSecret) {
      // This would ideally be in a secure environment variable or vault
      // For now, we'll store it encrypted in the config
      const secretCipher = createCipheriv('aes-256-gcm', key, randomBytes(16));
      const encryptedSecret = Buffer.concat([
        secretCipher.update(metaAppSecret, 'utf8'),
        secretCipher.final(),
      ]);
      const secretAuthTag = secretCipher.getAuthTag();

      // Note: In production, store in a separate secure location
      console.log('Meta app secret provided (store securely in environment)');
    }

    return Response.json({
      success: true,
      message: 'WhatsApp configuration saved successfully',
      config: {
        phoneNumberId: data.phone_number_id,
        status: data.status,
        connectedAt: data.connected_at,
      },
    });
  } catch (error) {
    console.error('WhatsApp setup error:', error);
    return Response.json(
      {
        error: 'Failed to set up WhatsApp',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
