export interface EsimCard {
  id: string;
  name: null;
  esimProviderId: string;
  price: number;
  country?: string;
  countryFlag?: string;
  esimProviderReference: string;
  esimProviderBundleName: string;
  qrUrl: string;
  created_at: Date;
  updated_at: Date;
  bundles: Bundle[];
  order: Order;
}

export interface Bundle {
  id: string;
  description: string;
  providerProductId: string;
  callTypeGroup: string;
  initialQuantity: number;
  remainingQuantity: number;
  assignmentReference: string;
  bundleState: string;
  unlimited: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Order {
  id: string;
  buy_order: string;
  state_order: string;
  productId: string;
  product_name: string;
  referenceId: string;
  referencesIds: string;
  type: string;
  channel: string;
  discount_code: null;
  action: string;
  product_desp: string;
  product_price: number;
  products: any[];
  payment_type: string;
  total: number;
  quantity: number;
  payment_result: string;
  exchange_rate: ExchangeRate;
}

export interface ExchangeRate {
  from: string;
  to: string;
  amount: number;
  date: Date;
  result: number;
  rate: number;
}
