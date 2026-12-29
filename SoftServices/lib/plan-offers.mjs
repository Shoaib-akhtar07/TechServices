export function checkoutAvailable(methods) {
  return Boolean(methods?.stripe || methods?.paypal || methods?.manual);
}

export function planOffers(site, plans, currency, methods) {
  const availability = checkoutAvailable(methods)
    ? 'https://schema.org/InStock'
    : 'https://schema.org/OutOfStock';
  return Object.values(plans).map(plan => ({
    '@type': 'Offer',
    name: site.name + ' Pro ' + plan.label,
    price: String(plan.price),
    priceCurrency: currency,
    availability,
    url: site.url + '/pricing/',
  }));
}
