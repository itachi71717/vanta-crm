'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

type Step = 'welcome' | 'supabase' | 'whatsapp' | 'complete';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('welcome');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState<Record<string, boolean>>({
    migrations: false,
    supabase: false,
    whatsapp: false,
  });

  // Supabase form state
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseKey, setSupabaseKey] = useState('');
  const [serviceRoleKey, setServiceRoleKey] = useState('');

  // WhatsApp form state
  const [whatsappToken, setWhatsappToken] = useState('');
  const [phoneNumberId, setPhoneNumberId] = useState('');
  const [metaAppSecret, setMetaAppSecret] = useState('');

  const handleRunMigrations = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/setup/migrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          supabaseUrl,
          serviceRoleKey,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to run migrations');
      }

      setCompleted((prev) => ({ ...prev, migrations: true }));
      setCompleted((prev) => ({ ...prev, supabase: true }));
      setStep('whatsapp');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleScanQRCode = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/whatsapp/setup-web', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to generate QR code');
      }

      const { qrCode } = await response.json();

      // Show QR code in modal/dialog
      // For now, just show success and move to complete
      setCompleted((prev) => ({ ...prev, whatsapp: true }));
      setStep('complete');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect WhatsApp');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveWhatsApp = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/whatsapp/setup-web', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: phoneNumberId,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to connect WhatsApp');
      }

      setCompleted((prev) => ({ ...prev, whatsapp: true }));
      setStep('complete');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to Vanta CRM</h1>
          <p className="text-lg text-gray-600">The professional WhatsApp CRM for teams. Get started in 5 minutes.</p>
        </div>

        {/* Progress Indicators */}
        <div className="mb-8 flex gap-2">
          {(['welcome', 'supabase', 'whatsapp', 'complete'] as const).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold transition ${
                  step === s
                    ? 'bg-blue-600 text-white'
                    : ['welcome', 'supabase', 'whatsapp', 'complete'].indexOf(s) <
                        ['welcome', 'supabase', 'whatsapp', 'complete'].indexOf(step)
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300 text-gray-600'
                }`}
              >
                {['welcome', 'supabase', 'whatsapp', 'complete'].indexOf(s) <
                ['welcome', 'supabase', 'whatsapp', 'complete'].indexOf(step) ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  i + 1
                )}
              </div>
              {i < 3 && <div className="h-1 w-8 bg-gray-300" />}
            </div>
          ))}
        </div>

        {/* Welcome Step */}
        {step === 'welcome' && (
          <Card>
            <CardHeader>
              <CardTitle>Welcome to Vanta CRM 👋</CardTitle>
              <CardDescription>
                Professional WhatsApp messaging platform for teams. Set up your business in 5 minutes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold text-sm">
                    1
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Connect your database</p>
                    <p className="text-sm text-gray-600">Link your Supabase account</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold text-sm">
                    2
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Add WhatsApp Business Account</p>
                    <p className="text-sm text-gray-600">Link your WhatsApp credentials</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold text-sm">
                    3
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Start using your CRM</p>
                    <p className="text-sm text-gray-600">Manage contacts, send messages, track sales</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => setStep('supabase')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Supabase Step */}
        {step === 'supabase' && (
          <Card>
            <CardHeader>
              <CardTitle>Step 1: Connect Your Database</CardTitle>
              <CardDescription>
                Link your Supabase project. We'll automatically set up all tables and features.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <div className="flex gap-3 rounded-lg bg-red-50 p-4 text-red-800">
                  <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Setup Error</p>
                    <p className="text-sm">{error}</p>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <Label htmlFor="supabase-url" className="text-gray-900">
                    Supabase Project URL
                  </Label>
                  <p className="text-sm text-gray-600 mb-2">
                    Find at: Settings → API → Project URL
                  </p>
                  <Input
                    id="supabase-url"
                    placeholder="https://your-project.supabase.co"
                    value={supabaseUrl}
                    onChange={(e) => setSupabaseUrl(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div>
                  <Label htmlFor="supabase-key" className="text-gray-900">
                    Supabase Anon Key
                  </Label>
                  <p className="text-sm text-gray-600 mb-2">
                    Find at: Settings → API → Anon Key
                  </p>
                  <Input
                    id="supabase-key"
                    placeholder="eyJ0eXAiOiJKV1QiLCJhbGc..."
                    value={supabaseKey}
                    onChange={(e) => setSupabaseKey(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div>
                  <Label htmlFor="service-role-key" className="text-gray-900">
                    Service Role Key (Secret)
                  </Label>
                  <p className="text-sm text-gray-600 mb-2">
                    Find at: Settings → API → Service Role Key
                  </p>
                  <Input
                    id="service-role-key"
                    placeholder="eyJ0eXAiOiJKV1QiLCJhbGc..."
                    type="password"
                    value={serviceRoleKey}
                    onChange={(e) => setServiceRoleKey(e.target.value)}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 p-4 text-blue-900 text-sm">
                <p className="font-medium mb-2">ℹ️ Where to find these?</p>
                <ol className="space-y-1 list-decimal list-inside">
                  <li>Open your Supabase project</li>
                  <li>Click Settings (bottom left)</li>
                  <li>Click API</li>
                  <li>Copy the three keys above</li>
                </ol>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep('welcome')}
                  disabled={loading}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={handleRunMigrations}
                  disabled={loading || !supabaseUrl || !serviceRoleKey}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Setting up...
                    </>
                  ) : (
                    <>
                      Continue <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* WhatsApp Step */}
        {step === 'whatsapp' && (
          <Card>
            <CardHeader>
              <CardTitle>Step 2: Connect Your WhatsApp</CardTitle>
              <CardDescription>
                Link your WhatsApp account to start sending and receiving messages.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && (
                <div className="flex gap-3 rounded-lg bg-red-50 p-4 text-red-800">
                  <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Error</p>
                    <p className="text-sm">{error}</p>
                  </div>
                </div>
              )}

              <div className="rounded-lg bg-blue-50 p-4 text-blue-900">
                <p className="font-medium mb-2">📱 Easiest Way: Scan QR Code</p>
                <p className="text-sm mb-4">
                  Open WhatsApp on your phone and scan this QR code. No business account needed!
                </p>
                <Button
                  onClick={() => handleScanQRCode()}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating QR Code...
                    </>
                  ) : (
                    <>
                      📱 Scan QR Code
                    </>
                  )}
                </Button>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 font-medium mb-4">Or connect with Business Account credentials:</p>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="wa-token" className="text-gray-900">
                      WhatsApp Business Account Token
                    </Label>
                    <p className="text-sm text-gray-600 mb-2">
                      From: Meta for Developers → Your App → WhatsApp → API Access Token
                    </p>
                    <Input
                      id="wa-token"
                      placeholder="EAAH7HB..."
                      type="password"
                      value={whatsappToken}
                      onChange={(e) => setWhatsappToken(e.target.value)}
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone-id" className="text-gray-900">
                      Phone Number ID
                    </Label>
                    <p className="text-sm text-gray-600 mb-2">
                      From: WhatsApp Business Account → Phone Numbers
                    </p>
                    <Input
                      id="phone-id"
                      placeholder="1234567890123456"
                      value={phoneNumberId}
                      onChange={(e) => setPhoneNumberId(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep('supabase')}
                  disabled={loading}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  onClick={handleSaveWhatsApp}
                  disabled={loading}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      {!whatsappToken ? 'Skip for Now' : 'Complete Setup'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Complete Step */}
        {step === 'complete' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-green-600">Vanta CRM is Ready! 🚀</CardTitle>
              <CardDescription>
                Your professional WhatsApp messaging platform is live and ready to manage conversations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Database Ready</p>
                    <p className="text-sm text-gray-600">All tables and security configured</p>
                  </div>
                </div>
                {whatsappToken && (
                  <div className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">WhatsApp Connected</p>
                      <p className="text-sm text-gray-600">Ready to send and receive messages</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-lg bg-green-50 p-4 text-green-900 text-sm">
                <p className="font-medium mb-2">What's next?</p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Add your first contacts</li>
                  <li>Create a sales pipeline</li>
                  <li>Set up automations</li>
                  <li>Invite team members</li>
                </ul>
              </div>

              <Button
                onClick={() => router.push('/dashboard')}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                Go to Dashboard
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
