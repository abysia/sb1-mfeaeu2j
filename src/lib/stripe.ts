import { supabase } from './supabase';

export interface CheckoutSessionData {
  price_id: string;
  success_url: string;
  cancel_url: string;
  mode: 'payment' | 'subscription';
}

export const createCheckoutSession = async (data: CheckoutSessionData) => {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  
  if (sessionError || !session?.access_token) {
    throw new Error('Authentication required');
  }

  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/stripe-checkout`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to create checkout session');
  }

  return response.json();
};

export const redirectToCheckout = async (sessionId: string) => {
  // In a real implementation, you would use Stripe.js to redirect
  // For now, we'll simulate the redirect
  console.log('Redirecting to Stripe checkout with session:', sessionId);
  
  // Simulate redirect delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // For demo purposes, redirect to success page
  window.location.href = '/success';
};