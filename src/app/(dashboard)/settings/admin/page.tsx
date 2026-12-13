'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CheckCircle2, Users, Settings, Key } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    activeUsers: 0,
    totalContacts: 0,
    messagesThisMonth: 0,
    whatsappConnected: 0,
  });
  const [loading, setLoading] = useState(true);
  const [brandName, setBrandName] = useState('WhatsApp CRM');
  const [logoUrl, setLogoUrl] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#3b82f6');

  useEffect(() => {
    // Load admin settings and stats
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(false);
    } catch (error) {
      console.error('Failed to load stats:', error);
      setLoading(false);
    }
  };

  const handleSaveBranding = async () => {
    // Save branding settings
    console.log('Saving branding:', { brandName, logoUrl, primaryColor });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage your WhatsApp CRM platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.activeUsers}</div>
            <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Contacts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.totalContacts}</div>
            <p className="text-xs text-gray-500 mt-2">Across all accounts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.messagesThisMonth}</div>
            <p className="text-xs text-gray-500 mt-2">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">WhatsApp Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.whatsappConnected}</div>
            <p className="text-xs text-gray-500 mt-2">Connected accounts</p>
          </CardContent>
        </Card>
      </div>

      {/* Branding Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Branding & White Label
          </CardTitle>
          <CardDescription>
            Customize the appearance for your customers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="brand-name" className="text-gray-900 font-medium">
              Platform Name
            </Label>
            <p className="text-sm text-gray-600 mb-2">
              Shown in browser title, emails, and UI
            </p>
            <Input
              id="brand-name"
              placeholder="WhatsApp CRM"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="logo-url" className="text-gray-900 font-medium">
              Logo URL
            </Label>
            <p className="text-sm text-gray-600 mb-2">
              Your company logo (recommended: 200x50px)
            </p>
            <Input
              id="logo-url"
              placeholder="https://your-domain.com/logo.png"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="primary-color" className="text-gray-900 font-medium">
              Primary Color
            </Label>
            <p className="text-sm text-gray-600 mb-2">
              Used for buttons, links, and highlights
            </p>
            <div className="flex gap-3">
              <Input
                id="primary-color"
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-20 h-10"
              />
              <Input
                type="text"
                placeholder="#3b82f6"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="flex-1"
              />
            </div>
          </div>

          <Button
            onClick={handleSaveBranding}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Save Branding
          </Button>
        </CardContent>
      </Card>

      {/* Platform Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Platform Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
            <div>
              <p className="font-medium text-gray-900">Database Connection</p>
              <p className="text-sm text-gray-600">Supabase PostgreSQL</p>
            </div>
            <CheckCircle2 className="h-5 w-5 text-green-600" />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50">
            <div>
              <p className="font-medium text-gray-900">Authentication</p>
              <p className="text-sm text-gray-600">Supabase Auth</p>
            </div>
            <CheckCircle2 className="h-5 w-5 text-blue-600" />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50">
            <div>
              <p className="font-medium text-gray-900">WhatsApp Integration</p>
              <p className="text-sm text-gray-600">Configure per user</p>
            </div>
            <AlertCircle className="h-5 w-5 text-amber-600" />
          </div>
        </CardContent>
      </Card>

      {/* User Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            User Management
          </CardTitle>
          <CardDescription>
            Manage user accounts and permissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              View All Users
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Manage Subscriptions
            </Button>
            <Button variant="outline" className="w-full justify-start">
              View Audit Logs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
