import appConfig from '../../vite.config.js'

// Public-site preview only: never load the imported dotenv file into Vite.
export default {
  ...appConfig,
  envDir: false,
  envPrefix: 'FIGMA_PREVIEW_PUBLIC_',
  server: {
    ...appConfig.server,
    proxy: {},
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/backend/**', '**/dist/**', '**/*.zip'],
    },
  },
}
