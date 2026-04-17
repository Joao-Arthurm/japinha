export interface Profile {
  name: string;
  username: string;
  bio: string;
  avatar: string;
  banner: string;
  template?: 'privacy' | 'onlyfans';
  mediaCount?: number;
  videoCount?: number;
  likeCount?: number;
  language?: 'pt' | 'en' | 'es' | 'it';
}

export interface Plan {
  title: string;
  price: number;
  discount: string;
}

export interface ApiConfig {
  provider: 'nitro' | 'paradise' | 'buckpay' | 'waymb';
  nitroPublicKey?: string;
  nitroPrivateKey?: string;
  paradiseApiKey?: string;
  paradiseShopId?: string;
  buckpayToken?: string;
  buckpayUserAgent?: string;
  waymbClientId?: string;
  waymbClientSecret?: string;
  waymbAccountEmail?: string;
}

export interface CheckoutConfig {
  requireLeadCapture: boolean;
  showReward: boolean;
  leadFields?: 'both' | 'name' | 'email'; // quais campos exibir no formulário de lead
}

export interface AnalyticsConfig {
  facebookPixelId?: string;
  tiktokPixelId?: string;
  tiktokAccessToken?: string; // TikTok Conversions API (server-side)
  microsoftClarityId?: string;
}

export interface ProductConfig {
  enabled: boolean;
  welcomeMessage: string;
  externalLink: string;
}

export interface ChatConfig {
  enabled: boolean;
  bubbleMessage: string;
  messages: string[];
  audioMedia?: string;
  audioEnabled?: boolean;
  giftMedia: string;
  giftMediaType: 'image' | 'video';
}

export interface SiteConfig {
  profile: Profile;
  apiConfig?: ApiConfig;
  checkoutConfig: CheckoutConfig;
  analyticsConfig: AnalyticsConfig;
  plans: Plan[];
  productConfig: ProductConfig;
  chatConfig: ChatConfig;
}

export interface Model extends SiteConfig {
  id: string;
}

export interface AppConfig {
  models: Model[];
  activeModelId: string;
  activeData: SiteConfig;
}

export interface CustomerData {
  name: string;
  email: string;
  document: string;
  phone: string;
}
