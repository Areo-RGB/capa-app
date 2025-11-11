import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.capa.app',
  appName: 'capa-app',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;
