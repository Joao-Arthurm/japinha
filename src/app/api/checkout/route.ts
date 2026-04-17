import { NextResponse } from 'next/server';
import { generatePix } from '@/lib/payments';
import fallbackConfig from '@/data/profile.json';
import { SiteConfig, ApiConfig, Model } from '@/types/site';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, amount, description, customer, productName, planName, paymentMethod } = body;

    if (!amount || !customer) {
      return NextResponse.json({ success: false, error: 'Campos obrigatórios faltando' }, { status: 400 });
    }

    let siteConfig: SiteConfig | null = null;
    
    if (username) {
      const filePath = path.join(process.cwd(), 'src', 'data', 'models.json');
      if (fs.existsSync(filePath)) {
        try {
          const fileData = fs.readFileSync(filePath, 'utf8');
          const models: Model[] = JSON.parse(fileData);
          const model = models.find((m) => m?.profile?.username?.toLowerCase() === username.toLowerCase());
          if (model) {
            siteConfig = model as unknown as SiteConfig;
          }
        } catch (e) {
          console.error('Erro lendo models.json:', e);
        }
      }
    }
    
    if (!siteConfig) {
      siteConfig = fallbackConfig as unknown as SiteConfig;
    }

    const config = siteConfig?.apiConfig || { provider: 'nitro', nitroPublicKey: '', nitroPrivateKey: '', paradiseApiKey: '', paradiseShopId: '', waymbClientId: '', waymbClientSecret: '' } as ApiConfig;

    const finalCredentials = {
      provider: config.provider || 'paradise',
      nitro: { 
        publicKey: config.nitroPublicKey || '', 
        privateKey: config.nitroPrivateKey || '' 
      },
      paradise: { 
        apiKey: config.paradiseApiKey || '', 
        shopId: config.paradiseShopId || '' 
      },
      buckpay: {
        token: config.buckpayToken || '',
        userAgent: config.buckpayUserAgent || ''
      },
      waymb: {
        clientId: config.waymbClientId || '',
        clientSecret: config.waymbClientSecret || '',
        accountEmail: config.waymbAccountEmail || '',
      }
    };

    const result = await generatePix(
      amount,
      description,
      finalCredentials,
      customer,
      productName,
      planName,
      paymentMethod
    );

    console.log('[DEBUG] Checkout API result:', result);

    return NextResponse.json(result);
  } catch (err) {
    const error = err as Error;
    console.error('[DEBUG] Checkout API error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
