import siteConfigData from '@/data/profile.json';
import ProfileView from '@/components/ProfileView';
import OnlyFansView from '@/components/OnlyFansView';
import { SiteConfig } from '@/types/site';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = siteConfigData as unknown as SiteConfig;
  const template = siteConfig.profile?.template || 'privacy';
  const name = siteConfig.profile?.name || 'User';
  const username = siteConfig.profile?.username || 'user';
  
  if (template === 'onlyfans') {
    return {
      title: `${name} (@${username}) - OnlyFans`,
      description: siteConfig.profile?.bio || '',
      icons: {
        icon: '/of-favicon.ico'
      }
    };
  } else {
    return {
      title: `Privacy | Checkout ${name}`,
      description: siteConfig.profile?.bio || '',
      icons: {
        icon: '/favicon.png'
      }
    }
  }
}

export default function Home() {
  const siteConfig = siteConfigData as unknown as SiteConfig;

  // Higienização: Mantemos OBRIGATORIAMENTE o provider para o frontend funcionar
  const publicData = JSON.parse(JSON.stringify(siteConfig));
  if (publicData.apiConfig) {
    publicData.apiConfig = { provider: publicData.apiConfig.provider };
  }

  const template = publicData.profile?.template ?? 'privacy';

  if (template === 'onlyfans') {
    return <OnlyFansView data={publicData as SiteConfig} />;
  }

  return <ProfileView data={publicData as SiteConfig} />;
}
