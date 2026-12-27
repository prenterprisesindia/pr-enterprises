import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!)
  : null;

export interface EnquiryInsertPayload {
  full_name: string;
  company_name: string;
  business_email: string;
  phone: string;
  country: string;
  buyer_type: string;
  product_required: string;
  required_quantity: string;
  quantity_unit?: string;
  destination_country?: string;
  additional_requirements?: string;
}

export async function submitEnquiry(payload: EnquiryInsertPayload): Promise<{
  referenceCode: string;
}> {
  if (!supabase) {
    throw new Error('Supabase is not configured. Please check environment variables.');
  }

  const refCode = `PR-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .slice(2, 7)
    .toUpperCase()}`;

  const { error } = await supabase.from('enquiries').insert({
    reference_code: refCode,
    full_name: payload.full_name.trim(),
    company_name: payload.company_name.trim(),
    business_email: payload.business_email.trim().toLowerCase(),
    phone: payload.phone.trim() || 'Not provided',
    country: payload.country.trim(),
    buyer_type: payload.buyer_type,
    product_required: payload.product_required,
    required_quantity: payload.required_quantity.trim() || 'To be confirmed',
    quantity_unit: payload.quantity_unit || 'MT',
    destination_country: payload.destination_country || payload.country.trim(),
    additional_requirements: payload.additional_requirements?.trim() || null,
    status: 'New',
  });

  if (error) {
    throw new Error(error.message || 'Unable to submit enquiry right now.');
  }

  return { referenceCode: refCode };
}
