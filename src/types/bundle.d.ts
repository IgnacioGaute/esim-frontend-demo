export interface BundleCountry {
  name: string;
  region: string;
  iso: string;
}

export interface Bundle {
  name: string;
  description: string;
  countries: BundleCountry[];
  dataAmount: number;
  duration: number;
  speed: string[] | null;
  autostart: boolean;
  unlimited: boolean;
  roamingEnabled: BundleCountry[];
  imageUrl: string;
  price: number;
  groups: string[];
}
