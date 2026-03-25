import type { Metadata } from 'next';
import { Inter, Playfair_Display, Silkscreen } from 'next/font/google';
import './globals.css';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import HeroAssistant from './components/HeroAssistant';
import SmoothScroll3D from './components/SmoothScroll3D';
import FloatingParticles from './components/FloatingParticles';
import { VoiceAssistantProvider } from './hooks/useVoiceAssistant';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], style: ['italic', 'normal'], variable: '--font-playfair' });
const silkscreen = Silkscreen({ weight: '400', subsets: ['latin'], variable: '--font-pixel' });

export const metadata: Metadata = {
  title: 'Artemii Lebedev — Art Director & UI Designer Replica',
  description: 'Portfolio clone of Artemii Lebedev.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${silkscreen.variable}`}>
      <body className="font-sans antialiased bg-black text-white selection:bg-white selection:text-black">
        <VoiceAssistantProvider>
          <CustomCursor />
          <Header />
          <HeroAssistant />
          <FloatingParticles />
          <SmoothScroll3D>
            {children}
          </SmoothScroll3D>
        </VoiceAssistantProvider>
      </body>
    </html>
  );
}
