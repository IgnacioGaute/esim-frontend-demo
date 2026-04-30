import { create } from 'zustand';

export interface ResellerInfo {
  company: {
    name: string;
    address: string;
    phone: string;
    email: string;
    logo: string;
  };
  palette: {
    primary: string;
    secondary: string;
    tertiary?: string;
  };
  home?: {
    sections?: {
      heading: string;
      description: string;
      image_url: string;
    }[];
    backgroundImage?: string;
    main_heading?: string;
    main_description?: string;
    main_get_esim?: string;
  };
  footer?: {
    logo_url: string;
  };
  navbar?: {
    logo_url: string;
    contact_url: string;
    about_url: string;
    is_login_enabled: boolean;
  };
  terms_and_conditions?: string;
  privacy_policy?: string;
}

interface ResellerStore {
  isResllerSite: boolean;
  dispatchIsResellerSite: (value: boolean) => void;
  resellerInfo: ResellerInfo;
  dispatchResellerInfo: (value: ResellerInfo) => void;
  isLoading: boolean;
  dispatchIsLoading: (value: boolean) => void;
  referralCode: string | null;
  dispatchReferralCode: (value: string | null) => void;
}

const useResellerStore = create<ResellerStore>()(set => ({
  isResllerSite: false,
  dispatchIsResellerSite: (value: boolean) => set(() => ({ isResllerSite: value })),
  resellerInfo: {
    company: {
      name: 'Reseller Company Test',
      address: 'Av. Test 1234, Santiago, Chile',
      phone: '+56 9 4848 4848',
      email: 'test@reseller.com',
      logo: 'https://i.imgur.com/U2eSUdK.jpeg',
    },
    palette: {
      primary: '#3498db',
      secondary: '#2c3e50',
      tertiary: '#e74c3c',
    },
    home: {
      backgroundImage: 'https://i.imgur.com/C8xkQFg.jpeg',
    },
  },
  dispatchResellerInfo: (value: ResellerInfo) => set(() => ({ resellerInfo: value })),
  isLoading: true,
  dispatchIsLoading: (value: boolean) => set(() => ({ isLoading: value })),
  referralCode: null,
  dispatchReferralCode: (value: string | null) => set(() => ({ referralCode: value })),
}));

export default useResellerStore;
