import localFont from 'next/font/local';

// Fontes hospedadas dentro do próprio projeto.
// Isso evita que o build dependa de respostas externas do Google Fonts.
const spaceGrotesk = localFont({
  src: './fonts/SpaceGrotesk-Latin.woff2',
  variable: '--font-Space_Grotesk',
  display: 'swap',
  weight: '300 700',
  preload: true,
});

const ibmPlexMono = localFont({
  src: [
    { path: './fonts/IBMPlexMono-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/IBMPlexMono-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/IBMPlexMono-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/IBMPlexMono-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-IBM_Plex_Mono',
  display: 'swap',
  preload: true,
});

export const fonts = [spaceGrotesk.variable, ibmPlexMono.variable];
