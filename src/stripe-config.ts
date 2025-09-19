export interface StripeProduct {
  id: string;
  priceId: string;
  name: string;
  description: string;
  price: number;
  mode: 'payment' | 'subscription';
  type: 'residential' | 'mobile';
  data: string;
  category: 'starter' | 'pro' | 'growth' | 'enterprise' | 'bronze' | 'silver' | 'gold';
  perGBPrice: number;
  bonusGB?: number;
}

export const stripeProducts: StripeProduct[] = [
  // Residential Proxies
  {
    id: 'prod_T4fmIr3zBgTaR5',
    priceId: 'price_1S8WQX3JrXAkLy3vkmRXcdam',
    name: 'Starter Residential Proxy Plan 5GB',
    description: 'Access millions of real residential IPs worldwide. Ideal for web scraping, ad verification, and data collection. Rotating and sticky sessions available. Usage billed per GB.',
    price: 7.95,
    mode: 'payment',
    type: 'residential',
    data: '5GB',
    category: 'starter',
    perGBPrice: 1.59
  },
  {
    id: 'prod_T4fqH6CSNXolvj',
    priceId: 'price_1S8WUQ3JrXAkLy3vcNloscyz',
    name: 'Pro Residential Proxy Plan 20GB+ Bonus 10GB',
    description: 'Access millions of real residential IPs worldwide. Ideal for web scraping, ad verification, and data collection. Rotating and sticky sessions available. Usage billed per GB.',
    price: 25.00,
    mode: 'subscription',
    type: 'residential',
    data: '20GB',
    category: 'pro',
    perGBPrice: 1.25,
    bonusGB: 10
  },
  {
    id: 'prod_T30NpR2jbpYG0u',
    priceId: 'price_1S6uMs3JrXAkLy3v8I9b2mO5',
    name: 'Growth Residential Proxy Plan 50GB + Bonus 15GB',
    description: 'Access millions of real residential IPs worldwide. Ideal for web scraping, ad verification, and data collection. Rotating and sticky sessions available. Usage billed per GB.',
    price: 49.50,
    mode: 'subscription',
    type: 'residential',
    data: '50GB',
    category: 'growth',
    perGBPrice: 0.99,
    bonusGB: 15
  },
  {
    id: 'prod_T30PmoUOS66jse',
    priceId: 'price_1S6uOH3JrXAkLy3v9yaBWNiD',
    name: 'Enterprise Residential Proxy Plan 100GB + Bonus 20GB',
    description: 'Access millions of real residential IPs worldwide. Ideal for web scraping, ad verification, and data collection. Rotating and sticky sessions available. Usage billed per GB.',
    price: 69.00,
    mode: 'subscription',
    type: 'residential',
    data: '100GB',
    category: 'enterprise',
    perGBPrice: 0.69,
    bonusGB: 20
  },
  {
    id: 'prod_T4fv1DBRzJs7VO',
    priceId: 'price_1S8WZV3JrXAkLy3v3LlZe3xm',
    name: 'Bronze Residential Proxy Plan 200GB',
    description: 'Access millions of real residential IPs worldwide. Ideal for web scraping, ad verification, and data collection. Rotating and sticky sessions available. Usage billed per GB.',
    price: 80.00,
    mode: 'subscription',
    type: 'residential',
    data: '200GB',
    category: 'bronze',
    perGBPrice: 0.40
  },
  {
    id: 'prod_T30SDJPUyJRMa8',
    priceId: 'price_1S6uR73JrXAkLy3vEptnpSBK',
    name: 'Silver Residential Proxy Plan 500GB',
    description: 'Access millions of real residential IPs worldwide. Ideal for web scraping, ad verification, and data collection. Rotating and sticky sessions available. Usage billed per GB.',
    price: 175.00,
    mode: 'subscription',
    type: 'residential',
    data: '500GB',
    category: 'silver',
    perGBPrice: 0.35
  },
  {
    id: 'prod_T30VQPsFi3bO5c',
    priceId: 'price_1S6uUH3JrXAkLy3vOh3fwqYj',
    name: 'Gold Residential Proxy Plan per 1TB',
    description: 'Access millions of real residential IPs worldwide. Ideal for web scraping, ad verification, and data collection. Rotating and sticky sessions available. Usage billed per GB.',
    price: 0, // Contact sales
    mode: 'subscription',
    type: 'residential',
    data: '1TB',
    category: 'gold',
    perGBPrice: 0.299
  },

  // Mobile Proxies
  {
    id: 'prod_T2z2HYbwF7opl4',
    priceId: 'price_1S6t493JrXAkLy3vpDgMVOkv',
    name: 'Starter Mobile Proxy Plan 5GB',
    description: 'Premium mobile IPs from real carrier networks. Perfect for social media management, sneaker sites, and apps requiring mobile authenticity. Rotating and sticky sessions available. Usage billed per GB.',
    price: 10.00,
    mode: 'payment',
    type: 'mobile',
    data: '5GB',
    category: 'starter',
    perGBPrice: 2.00
  },
  {
    id: 'prod_T2z3T4umIJOVeA',
    priceId: 'price_1S6t5r3JrXAkLy3v2b2om8GR',
    name: 'Pro Mobile Proxy Plan 20GB + Bonus 10GB',
    description: 'Premium mobile IPs from real carrier networks. Perfect for social media management, sneaker sites, and apps requiring mobile authenticity. Rotating and sticky sessions available. Usage billed per GB.',
    price: 37.00,
    mode: 'subscription',
    type: 'mobile',
    data: '20GB',
    category: 'pro',
    perGBPrice: 1.85,
    bonusGB: 10
  },
  {
    id: 'prod_T2z9HEvsOc8Bw2',
    priceId: 'price_1S6tAz3JrXAkLy3vJEZt3qBE',
    name: 'Growth Mobile Proxy Plan 50GB + Bonus 15GB',
    description: 'Premium mobile IPs from real carrier networks. Perfect for social media management, sneaker sites, and apps requiring mobile authenticity. Rotating and sticky sessions available. Usage billed per GB.',
    price: 85.00,
    mode: 'subscription',
    type: 'mobile',
    data: '50GB',
    category: 'growth',
    perGBPrice: 1.70,
    bonusGB: 15
  },
  {
    id: 'prod_T2zBh5ILkuXpVa',
    priceId: 'price_1S6tDA3JrXAkLy3vv8k20Y32',
    name: 'Enterprise Mobile Proxy Plan 100GB+ Bonus 20GB',
    description: 'Premium mobile IPs from real carrier networks. Perfect for social media management, sneaker sites, and apps requiring mobile authenticity. Rotating and sticky sessions available. Usage billed per GB.',
    price: 149.00,
    mode: 'subscription',
    type: 'mobile',
    data: '100GB',
    category: 'enterprise',
    perGBPrice: 1.49,
    bonusGB: 20
  },
  {
    id: 'prod_T2zCiteTeXKFDY',
    priceId: 'price_1S6tEL3JrXAkLy3vk41aFsZh',
    name: 'Bronze Mobile Proxy Plan 200GB',
    description: 'Premium mobile IPs from real carrier networks. Perfect for social media management, sneaker sites, and apps requiring mobile authenticity. Rotating and sticky sessions available. Usage billed per GB.',
    price: 198.00,
    mode: 'subscription',
    type: 'mobile',
    data: '200GB',
    category: 'bronze',
    perGBPrice: 0.99
  },
  {
    id: 'prod_T2zEmoDkm3FShw',
    priceId: 'price_1S6tFy3JrXAkLy3vG2Hqhvw1',
    name: 'Silver Mobile Proxy Plan 500GB',
    description: 'Premium mobile IPs from real carrier networks. Perfect for social media management, sneaker sites, and apps requiring mobile authenticity. Rotating and sticky sessions available. Usage billed per GB.',
    price: 375.00,
    mode: 'subscription',
    type: 'mobile',
    data: '500GB',
    category: 'silver',
    perGBPrice: 0.75
  },
  {
    id: 'prod_T2zHjQSuLIzlgY',
    priceId: 'price_1S6tJ83JrXAkLy3vzGR89UHt',
    name: 'Gold Mobile Proxy Plan per 1TB',
    description: 'Premium mobile IPs from real carrier networks. Perfect for social media management, sneaker sites, and apps requiring mobile authenticity. Rotating and sticky sessions available. Usage billed per GB.',
    price: 0, // Contact sales
    mode: 'subscription',
    type: 'mobile',
    data: '1TB',
    category: 'gold',
    perGBPrice: 0.69
  }
];

// Helper functions
export const getProductsByType = (type: 'residential' | 'mobile') => {
  return stripeProducts.filter(product => product.type === type);
};

export const getProductsByCategory = (category: 'starter' | 'pro' | 'growth' | 'enterprise' | 'bronze' | 'silver' | 'gold') => {
  return stripeProducts.filter(product => product.category === category);
};

export const getProductByPriceId = (priceId: string) => {
  return stripeProducts.find(product => product.priceId === priceId);
};

export const getProductById = (id: string) => {
  return stripeProducts.find(product => product.id === id);
};

export const getRegularPlans = (type: 'residential' | 'mobile') => {
  return stripeProducts.filter(product => 
    product.type === type && 
    ['starter', 'pro', 'growth', 'enterprise'].includes(product.category)
  );
};

export const getDistributorPlans = (type: 'residential' | 'mobile') => {
  return stripeProducts.filter(product => 
    product.type === type && 
    ['bronze', 'silver', 'gold'].includes(product.category)
  );
};