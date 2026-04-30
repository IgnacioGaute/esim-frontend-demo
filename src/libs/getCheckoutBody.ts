interface CheckoutBundle {
  name: string;
  quantity: number;
  price: number;
}

interface BodyCheckout {
  esims: any[];
  products: CheckoutBundle[];
  channel: string;
  action: string;
  type: string;
  lang?: string;
}

export const getCheckoutBody = (bundles: CheckoutBundle[], total: number): BodyCheckout => {
  return {
    esims: [],
    products: bundles,
    channel: 'WEB',
    action: 'NEW',
    type: 'ESIM',
  };
};
