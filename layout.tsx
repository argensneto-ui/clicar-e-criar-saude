import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Clicar e Criar Saúde | Tecnologia para clínicas e consultórios',
  description: 'Tecnologia, gestão e inovação para clínicas e consultórios. Suporte de TI, sistemas, automação, presença digital e segurança.',
  metadataBase: new URL('https://www.clicarecriar.com.br'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Clicar e Criar Saúde',
    description: 'Seu consultório cuida de pessoas. A gente cuida da tecnologia.',
    url: 'https://www.clicarecriar.com.br',
    siteName: 'Clicar e Criar Saúde',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
