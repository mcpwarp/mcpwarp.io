// Single source of truth for the current payment provider. Used by
// src/components/PaymentProvider.astro (terms.astro, privacy.astro) and
// mirrored inline (with an HTML comment pointing back here) in
// src/content/docs/docs/how-to/billing.md, which can't import components.
//
// Polar is the merchant of record; set this to null to fall back to generic wording.
export type PaymentProvider = {
  name: string;
  shortName: string;
  url: string;
  buyerTermsUrl: string;
  privacyUrl: string;
  since?: string;
};

export const paymentProvider: PaymentProvider | null = {
  name: 'Polar Software, Inc.',
  shortName: 'Polar',
  url: 'https://polar.sh',
  buyerTermsUrl: 'https://polar.sh/legal/checkout-buyer-terms',
  privacyUrl: 'https://polar.sh/legal/privacy-policy',
};
