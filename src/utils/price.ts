import { Language, TourPackage } from '../types';

export function formatPackagePrice(pkg: TourPackage, lang: Language = 'en', overrideAmount?: number): string {
  if (pkg.priceOnRequest && overrideAmount === undefined) {
    return lang === 'id' ? 'Hubungi Admin' : 'Best Deal (Ask WA)';
  }
  const amount = overrideAmount ?? pkg.price;
  if (pkg.currency === 'IDR') {
    return `IDR ${amount.toLocaleString('id-ID')}`;
  }
  return `USD $${amount}`;
}
