export interface ClinicConfig {
  name: string;
  subtitle: string;
  brandColor: string;
  enabledModules: string[];
  availableLenses: string[];
  services: string[];
  warranty: string;
  promotion: string;
  timeBudget: number;
  inactivitySeconds: number;
}
