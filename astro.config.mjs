// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com',
  integrations: [mdx(), sitemap()],

  fonts: [
    {
          provider: fontProviders.local(),
          name: 'ReservoirGrunge',
          cssVariable: '--font-reservoir-grunge',
          fallbacks: ['sans-serif'],
          options: {
              variants: [
                  {
                      src: ['./src/assets/fonts/ReservoirGrunge.ttf'],
                      weight: 400,
                      style: 'normal',
                      display: 'swap',
                  }
              ],
          },
      },
    {
          provider: fontProviders.local(),
          name: 'DabreGrunge',
          cssVariable: '--font-dabre-grunge',
          fallbacks: ['sans-serif'],
          options: {
              variants: [
                  {
                      src: ['./src/assets/fonts/DabreGrunge.otf'],
                      weight: 400,
                      style: 'normal',
                      display: 'swap',
                  }
              ],
          },
      },
    {
          provider: fontProviders.local(),
          name: 'LaMachineCompany',
          cssVariable: '--font-machine-company',
          fallbacks: ['sans-serif'],
          options: {
              variants: [
                  {
                      src: ['./src/assets/fonts/LaMachineCompany.ttf'],
                      weight: 400,
                      style: 'normal',
                      display: 'swap',
                  }
              ],
          },
      },
    {
          provider: fontProviders.local(),
          name: 'BobbyJones',
          cssVariable: '--font-bobby-jones',
          fallbacks: ['sans-serif'],
          options: {
              variants: [
                  {
                      src: ['./src/assets/fonts/Bobby-Jones/BobbyRoughSoft.ttf'],
                      weight: 700,
                      style: 'normal',
                      display: 'swap',
                  },
                  {
                      src: ['./src/assets/fonts/Bobby-Jones/BobbyRoughSoftOutline.ttf'],
                      weight: 400,
                      style: 'normal',
                      display: 'swap',
                  },
              ],
          },
      },
      {
          provider: fontProviders.local(),
          name: 'Verdana',
          cssVariable: '--font-verdana',
          fallbacks: ['sans-serif'],
          options: {
              variants: [
                  {
                      src: ['./src/assets/fonts/Verdana/verdana.ttf'],
                      weight: 400,
                      style: 'normal',
                      display: 'swap',
                  },
                  {
                      src: ['./src/assets/fonts/Verdana/verdanab.ttf'],
                      weight: 700,
                      style: 'normal',
                      display: 'swap',
                  },
                  {
                      src: ['./src/assets/fonts/Verdana/verdanai.ttf'],
                      weight: 400,
                      style: 'italic',
                      display: 'swap',
                  },
                  {
                      src: ['./src/assets/fonts/Verdana/verdanaz.ttf'],
                      weight: 700,
                      style: 'italic',
                      display: 'swap',
                  }
              ],
          },
      },
	],

  vite: {
    plugins: [tailwindcss()],
  },
});