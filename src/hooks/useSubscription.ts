import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

interface Subscription {
  customer_id: string;
  subscription_id: string | null;
  subscription_status: string;
  price_id: string | null;
  current_period_start: number | null;
  current_period_end: number | null;
  cancel_at_period_end: boolean;
  payment_method_brand: string | null;
  payment_method_last4: string | null;
}

interface Profile {
  id: string;
  email: string;
  is_subscribed: boolean;
  created_at: string;
  updated_at: string;
}

export const useSubscription = () => {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setSubscription(null);
      setProfile(null);
      setLoading(false);
      return;
    }

    const fetchSubscription = async () => {
      try {
        // Fetch profile data
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (profileError) {
          console.error('Error fetching profile:', profileError);
        }

        setProfile(profileData || null);

        // Fetch subscription data
        const { data, error } = await supabase
          .from('stripe_user_subscriptions')
          .select('*')
          .maybeSingle();

        if (error) {
          console.error('Error fetching subscription:', error);
        }

        setSubscription(data || null);
      } catch (error) {
        console.error('Error fetching subscription:', error);
        setSubscription(null);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, [user]);

  // Check both profile.is_subscribed and Stripe subscription status
  const isActive = (profile?.is_subscribed === true) || 
    (subscription?.subscription_status === 'active' && 
     subscription.current_period_end && 
     new Date(subscription.current_period_end * 1000) > new Date());

  return { subscription, profile, loading, isActive };
};