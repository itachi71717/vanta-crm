import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function GET(req: Request) {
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

    // Get QR code from WhatsApp Web provider
    const { getActiveProvider } = await import('@/lib/whatsapp/provider');
    const provider = getActiveProvider();

    // Connect to WhatsApp Web
    await provider.connect();

    // Get QR code
    const qrCode = await provider.getQRCode?.();

    if (!qrCode) {
      return Response.json(
        { error: 'Failed to generate QR code' },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      qrCode,
      message: 'Scan this QR code with your WhatsApp phone',
    });
  } catch (error) {
    console.error('WhatsApp Web setup error:', error);
    return Response.json(
      {
        error: 'Failed to set up WhatsApp Web',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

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

    const { phoneNumber } = await req.json();

    // Check if already connected
    const { getActiveProvider } = await import('@/lib/whatsapp/provider');
    const provider = getActiveProvider();

    if (provider.isConnected()) {
      // Save to database
      const { error } = await supabase
        .from('whatsapp_config')
        .upsert({
          user_id: user.id,
          phone_number_id: phoneNumber || null,
          status: 'connected',
          connected_at: new Date().toISOString(),
          provider_type: 'whatsapp-web',
        }, {
          onConflict: 'user_id',
        });

      if (error) {
        return Response.json(
          { error: 'Failed to save configuration' },
          { status: 500 }
        );
      }

      return Response.json({
        success: true,
        message: 'WhatsApp Web connected successfully',
      });
    }

    return Response.json(
      { error: 'WhatsApp Web connection failed' },
      { status: 400 }
    );
  } catch (error) {
    console.error('WhatsApp Web connection error:', error);
    return Response.json(
      {
        error: 'Failed to connect WhatsApp Web',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
