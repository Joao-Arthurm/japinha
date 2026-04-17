import { NextResponse } from 'next/server';
import siteConfigData from '@/data/profile.json';
import { SiteConfig } from '@/types/site';
import crypto from 'crypto';

// Extrai o Pixel ID do script completo do TikTok
function extractTikTokPixelId(script: string): string | null {
  const match = script.match(/ttq\.load\(['"]([^'"]+)['"]\)/);
  return match ? match[1] : null;
}

// Envia evento de compra para a TikTok Conversions API (server-side)
async function sendTikTokPurchaseEvent(
  accessToken: string,
  pixelId: string,
  amount: number,
  eventId: string,
) {
  try {
    const payload = {
      pixel_code: pixelId,
      event: 'Purchase',
      event_id: eventId,
      timestamp: new Date().toISOString(),
      context: {
        user: {},
        page: { url: 'https://localhost' },
        library: { name: 'web', version: '2.4.0' },
      },
      properties: {
        value: amount,
        currency: 'BRL',
        content_type: 'product',
      },
    };

    await fetch('https://business-api.tiktok.com/open_api/v1.3/pixel/track/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Access-Token': accessToken,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // silently ignore — não bloqueia a resposta
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const transactionId = searchParams.get('transactionId');
  const provider      = searchParams.get('provider');
  const amountParam   = searchParams.get('amount'); // opcional, para CAPI

  if (!transactionId || !provider) {
    return NextResponse.json({ paid: false, error: 'Parâmetros ausentes' }, { status: 400 });
  }

  // Transações simuladas nunca retornam pago
  if (transactionId.startsWith('SIMULATED-')) {
    return NextResponse.json({ paid: false, simulated: true });
  }

  const siteConfig = siteConfigData as unknown as SiteConfig;
  const config     = siteConfig.apiConfig;
  const analytics  = siteConfig.analyticsConfig;

  try {
    let paid = false;

    if (provider === 'nitro' && config?.nitroPublicKey && config?.nitroPrivateKey) {
      const credentials = Buffer.from(`${config.nitroPublicKey}:${config.nitroPrivateKey}`).toString('base64');
      const res  = await fetch(`https://api.nitropagamento.app/${transactionId}`, {
        headers: { 'Authorization': `Basic ${credentials}` },
        cache: 'no-store',
      });
      const data = await res.json();
      paid = data?.data?.status === 'paid' || data?.data?.status === 'approved' || data?.status === 'paid';
    }

    if (provider === 'paradise' && config?.paradiseApiKey) {
      const res  = await fetch(`https://multi.paradisepags.com/api/v1/transaction.php?id=${transactionId}`, {
        headers: {
          'X-API-Key': config.paradiseApiKey,
          ...(config.paradiseShopId ? { 'X-Shop-Id': config.paradiseShopId } : {}),
        },
        cache: 'no-store',
      });
      const data = await res.json();
      paid = data?.status === 'approved' || data?.status === 'paid' || data?.payment_status === 'approved';
    }

    // Se pagamento confirmado, dispara TikTok Conversions API (server-side)
    if (paid && analytics?.tiktokAccessToken && analytics?.tiktokPixelId) {
      const pixelId = extractTikTokPixelId(analytics.tiktokPixelId) ?? analytics.tiktokPixelId;
      const amount  = amountParam ? parseFloat(amountParam) : 0;
      const eventId = crypto.randomUUID();
      await sendTikTokPurchaseEvent(analytics.tiktokAccessToken, pixelId, amount, eventId);
    }

    return NextResponse.json({ paid });
  } catch {
    return NextResponse.json({ paid: false });
  }
}
