/**
 * WhatsApp Provider Abstraction Layer
 * Supports: WhatsApp Web, Meta API, Twilio
 * Switch providers by changing WHATSAPP_PROVIDER env var
 */

export type ProviderType = 'whatsapp-web' | 'meta-api' | 'twilio';

export interface WhatsAppMessage {
  id: string;
  from: string;
  to: string;
  body: string;
  timestamp: number;
  status: 'sent' | 'delivered' | 'read' | 'failed';
  mediaUrl?: string;
  mediaType?: string;
}

export interface WhatsAppProvider {
  // Connection management
  connect(phoneNumber?: string): Promise<void>;
  disconnect(): Promise<void>;
  isConnected(): boolean;
  getQRCode?(): Promise<string>; // For WhatsApp Web only

  // Messaging
  sendMessage(to: string, body: string): Promise<string>;
  sendMedia(to: string, mediaUrl: string, caption?: string): Promise<string>;

  // Webhooks
  onMessage(callback: (message: WhatsAppMessage) => void): void;
  onStatusUpdate(callback: (id: string, status: string) => void): void;
  onError(callback: (error: Error) => void): void;

  // Health check
  healthCheck(): Promise<boolean>;
}

// Factory function to get provider
export function getProvider(type: ProviderType): WhatsAppProvider {
  switch (type) {
    case 'whatsapp-web':
      return new WhatsAppWebProvider();
    case 'meta-api':
      return new MetaAPIProvider();
    case 'twilio':
      return new TwilioProvider();
    default:
      throw new Error(`Unknown provider: ${type}`);
  }
}

// Get current active provider
export function getActiveProvider(): WhatsAppProvider {
  const providerType = (process.env.WHATSAPP_PROVIDER || 'whatsapp-web') as ProviderType;
  return getProvider(providerType);
}

// Provider implementations
class WhatsAppWebProvider implements WhatsAppProvider {
  private sock: any = null;
  private messageHandlers: ((msg: WhatsAppMessage) => void)[] = [];
  private statusHandlers: ((id: string, status: string) => void)[] = [];
  private errorHandlers: ((error: Error) => void)[] = [];
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 10;

  async connect(phoneNumber?: string): Promise<void> {
    // WhatsApp Web provider is available but requires optional dependencies
    // Use Twilio provider instead for production (WHATSAPP_PROVIDER=twilio)
    throw new Error(
      'WhatsApp Web provider requires optional dependencies. Use Twilio provider instead: set WHATSAPP_PROVIDER=twilio'
    );
  }

  async _connect_deprecated(phoneNumber?: string): Promise<void> {
    try {
      const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = await import(
        '@whiskeysockets/baileys'
      );
      const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');

      this.sock = makeWASocket({
        auth: state,
        printQRInTerminal: false,
        logger: require('pino')({ level: 'silent' }),
        browser: ['Vanta CRM', 'Safari', '1.0.0'],
      });

      this.sock.ev.on('connection.update', async (update: any) => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
          // QR code for scanning
          const { toDataURL } = await import('qrcode');
          const qrCode = await toDataURL(qr);
          // Store QR code for frontend to display
          if (global.onQRCode) {
            global.onQRCode(qrCode);
          }
        }

        if (connection === 'close') {
          const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;

          if (shouldReconnect && this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            setTimeout(() => this.connect(), Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000));
          }
        }

        if (connection === 'open') {
          this.reconnectAttempts = 0;
          console.log('WhatsApp Web connected ✓');
        }
      });

      this.sock.ev.on('messages.upsert', async (m: any) => {
        const msg = m.messages[0];
        if (!msg.key.fromMe && msg.message) {
          const whatsappMsg: WhatsAppMessage = {
            id: msg.key.id,
            from: msg.key.remoteJid || '',
            to: this.sock.user?.id || '',
            body: msg.message.conversation || msg.message.extendedTextMessage?.text || '',
            timestamp: msg.messageTimestamp || Date.now(),
            status: 'delivered',
          };

          this.messageHandlers.forEach((handler) => handler(whatsappMsg));
        }
      });

      this.sock.ev.on('creds.update', saveCreds);
    } catch (error) {
      this.errorHandlers.forEach((handler) => handler(error as Error));
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.sock) {
      await this.sock.logout();
      this.sock = null;
    }
  }

  isConnected(): boolean {
    return this.sock?.user?.id ? true : false;
  }

  async getQRCode(): Promise<string> {
    return new Promise((resolve) => {
      let qrResolved = false;
      global.onQRCode = (qr: string) => {
        if (!qrResolved) {
          qrResolved = true;
          resolve(qr);
        }
      };
    });
  }

  async sendMessage(to: string, body: string): Promise<string> {
    if (!this.sock) throw new Error('WhatsApp Web not connected');

    try {
      const jid = to.includes('@') ? to : `${to}@s.whatsapp.net`;
      const response = await this.sock.sendMessage(jid, { text: body });
      return response.key.id;
    } catch (error) {
      this.errorHandlers.forEach((handler) => handler(error as Error));
      throw error;
    }
  }

  async sendMedia(to: string, mediaUrl: string, caption?: string): Promise<string> {
    if (!this.sock) throw new Error('WhatsApp Web not connected');

    try {
      const jid = to.includes('@') ? to : `${to}@s.whatsapp.net`;
      const axios = (await import('axios')).default;
      const response = await axios.get(mediaUrl, { responseType: 'arraybuffer' });
      const buffer = Buffer.from(response.data);

      const messageObj: any = { image: buffer };
      if (caption) messageObj.caption = caption;

      const result = await this.sock.sendMessage(jid, messageObj);
      return result.key.id;
    } catch (error) {
      this.errorHandlers.forEach((handler) => handler(error as Error));
      throw error;
    }
  }

  onMessage(callback: (message: WhatsAppMessage) => void): void {
    this.messageHandlers.push(callback);
  }

  onStatusUpdate(callback: (id: string, status: string) => void): void {
    this.statusHandlers.push(callback);
  }

  onError(callback: (error: Error) => void): void {
    this.errorHandlers.push(callback);
  }

  async healthCheck(): Promise<boolean> {
    return this.isConnected();
  }
}

// Placeholder implementations for Meta and Twilio
class MetaAPIProvider implements WhatsAppProvider {
  async connect(): Promise<void> {
    throw new Error('Meta API provider not yet implemented');
  }

  async disconnect(): Promise<void> {}

  isConnected(): boolean {
    return false;
  }

  async sendMessage(): Promise<string> {
    throw new Error('Not implemented');
  }

  async sendMedia(): Promise<string> {
    throw new Error('Not implemented');
  }

  onMessage(): void {}

  onStatusUpdate(): void {}

  onError(): void {}

  async healthCheck(): Promise<boolean> {
    return false;
  }
}

class TwilioProvider implements WhatsAppProvider {
  private client: any = null;
  private phoneNumber: string = '';
  private messageHandlers: ((msg: WhatsAppMessage) => void)[] = [];
  private statusHandlers: ((id: string, status: string) => void)[] = [];
  private errorHandlers: ((error: Error) => void)[] = [];

  async connect(phoneNumber?: string): Promise<void> {
    try {
      const twilio = await import('twilio');

      const accountSid = process.env.TWILIO_ACCOUNT_SID;
      const authToken = process.env.TWILIO_AUTH_TOKEN;
      const whatsappPhoneNumber = phoneNumber || process.env.TWILIO_WHATSAPP_NUMBER;

      if (!accountSid || !authToken || !whatsappPhoneNumber) {
        throw new Error(
          'Missing Twilio credentials. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_NUMBER'
        );
      }

      this.client = twilio.default(accountSid, authToken);
      this.phoneNumber = whatsappPhoneNumber;

      // Test connection
      const account = await this.client.api.accounts.list({ limit: 1 });
      if (!account.length) {
        throw new Error('Failed to authenticate with Twilio');
      }

      console.log('Twilio WhatsApp connected ✓');
    } catch (error) {
      this.errorHandlers.forEach((handler) => handler(error as Error));
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    this.client = null;
  }

  isConnected(): boolean {
    return this.client ? true : false;
  }

  async sendMessage(to: string, body: string): Promise<string> {
    if (!this.client) throw new Error('Twilio not connected');

    try {
      const message = await this.client.messages.create({
        from: `whatsapp:${this.phoneNumber}`,
        to: `whatsapp:${to}`,
        body,
      });

      this.statusHandlers.forEach((handler) => handler(message.sid, 'sent'));
      return message.sid;
    } catch (error) {
      this.errorHandlers.forEach((handler) => handler(error as Error));
      throw error;
    }
  }

  async sendMedia(to: string, mediaUrl: string, caption?: string): Promise<string> {
    if (!this.client) throw new Error('Twilio not connected');

    try {
      const message = await this.client.messages.create({
        from: `whatsapp:${this.phoneNumber}`,
        to: `whatsapp:${to}`,
        mediaUrl: mediaUrl,
        body: caption || '',
      });

      this.statusHandlers.forEach((handler) => handler(message.sid, 'sent'));
      return message.sid;
    } catch (error) {
      this.errorHandlers.forEach((handler) => handler(error as Error));
      throw error;
    }
  }

  onMessage(callback: (message: WhatsAppMessage) => void): void {
    this.messageHandlers.push(callback);
  }

  onStatusUpdate(callback: (id: string, status: string) => void): void {
    this.statusHandlers.push(callback);
  }

  onError(callback: (error: Error) => void): void {
    this.errorHandlers.push(callback);
  }

  async healthCheck(): Promise<boolean> {
    if (!this.client) return false;

    try {
      const account = await this.client.api.accounts.list({ limit: 1 });
      return account.length > 0;
    } catch {
      return false;
    }
  }

  async handleWebhook(data: Record<string, any>): Promise<void> {
    try {
      const incomingMessage = data.Body;
      const from = data.From?.replace('whatsapp:', '');
      const to = data.To?.replace('whatsapp:', '');

      if (incomingMessage && from && to) {
        const whatsappMsg: WhatsAppMessage = {
          id: data.MessageSid,
          from,
          to,
          body: incomingMessage,
          timestamp: Date.now(),
          status: 'delivered',
        };

        this.messageHandlers.forEach((handler) => handler(whatsappMsg));
      }
    } catch (error) {
      this.errorHandlers.forEach((handler) => handler(error as Error));
    }
  }
}

// Global QR code handler
declare global {
  var onQRCode: ((qr: string) => void) | undefined;
}
