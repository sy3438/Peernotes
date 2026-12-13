import { seedDemonstrationData } from '../services/seedService';

declare global {
  interface Window {
    seedDemonstrationData?: typeof seedDemonstrationData;
  }
}

if (import.meta.env.DEV) {
  window.seedDemonstrationData = seedDemonstrationData;
}
