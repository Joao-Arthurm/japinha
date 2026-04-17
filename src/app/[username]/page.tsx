import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import ProfileView from '@/components/ProfileView';
import OnlyFansView from '@/components/OnlyFansView';
import { Model, SiteConfig } from '@/types/site';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { username: string } }): Promise<Metadata> {
  const { username } = params;
  const filePath = path.join(process.cwd(), 'src', 'data', 'models.json');
  
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      const models: Model[] = JSON.parse(data);
      const model = models.find((m) => m?.profile?.username?.toLowerCase() === username.toLowerCase());
      
      if (model) {
        const template = model.profile?.template || 'privacy';
        const name = model.profile?.name || username;
        
        if (template === 'onlyfans') {
          return {
            title: `${name} (@${model.profile.username}) - OnlyFans`,
            icons: {
              icon: '/of-favicon.ico'
            }
          };
        } else {
          return {
            title: `Privacy | Checkout ${name}`,
            icons: {
              icon: '/favicon.png'
            }
          }
        }
      }
    }
  } catch (error) {
    console.error('Erro ao gerar metadata:', error);
  }
  
  return {
    title: "Privacy | Conteúdo Exclusivo",
    icons: {
      icon: '/favicon.png'
    }
  };
}

export default async function ModelPage({ params }: { params: { username: string } }) {
  const { username } = params;

  // Carrega todos os modelos do "banco de dados" global
  const filePath = path.join(process.cwd(), 'src', 'data', 'models.json');
  let models: Model[] = [];

  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf8');
      models = JSON.parse(data);
    }
  } catch (error) {
    console.error('Erro ao ler models.json em ModelPage:', error);
  }

  // Busca o modelo pelo username (ignorando case)
  const model = models.find((m) =>
    m?.profile?.username?.toLowerCase() === username.toLowerCase()
  );

  // Se não encontrar, retorna 404
  if (!model) {
    notFound();
  }

  const siteData = model as unknown as SiteConfig;
  const publicData = JSON.parse(JSON.stringify(siteData));

  // Higienização de segurança: Mantemos apenas o provider (Vazamento de chaves no frontend é crítico)
  if (publicData.apiConfig) {
    publicData.apiConfig = { provider: publicData.apiConfig.provider };
  }

  const template = publicData.profile?.template ?? 'privacy';

  if (template === 'onlyfans') {
    return <OnlyFansView data={publicData as SiteConfig} />;
  }

  return <ProfileView data={publicData as SiteConfig} />;
}

// Opcional: Gerar parâmetros estáticos para build/cache se necessário em produção
export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), 'src', 'data', 'models.json');

  try {
    if (!fs.existsSync(filePath)) return [];

    const data = fs.readFileSync(filePath, 'utf8');
    const models: Model[] = JSON.parse(data);

    return models
      .filter((m) => m && m.profile && m.profile.username)
      .map((m) => ({
        username: m.profile.username,
      }));
  } catch (error) {
    console.error('Erro em generateStaticParams:', error);
    return [];
  }
}
