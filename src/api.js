// K29 · Döviz Çevirici · varyant b: Dolar tabanlı
export const TABAN = 'USD';
const KUR_ADRESI = 'https://api.frankfurter.dev/v1/latest?base=USD';
const ADLAR_ADRESI = 'https://api.frankfurter.dev/v1/currencies';

// Kurları ve para birimi adlarını çeker, FlatList'e uygun bir dizi döndürür.
export async function kurlariGetir() {
  const [kurCevap, adCevap] = await Promise.all([
    fetch(KUR_ADRESI),
    fetch(ADLAR_ADRESI),
  ]);
  if (!kurCevap.ok) {
    throw new Error('Sunucu hatası: ' + kurCevap.status);
  }
  const veri = await kurCevap.json(); // { amount, base, date, rates: { EUR: 0.92, ... } }
  const adlar = adCevap.ok ? await adCevap.json() : {}; // { EUR: "Euro", ... }

  // rates bir nesne: Object.entries ile [["EUR", 0.92], ...] dizisine çevriliyor.
  const liste = Object.entries(veri.rates).map(([kod, kur]) => ({
    code: kod,
    name: adlar[kod] || kod,
    rate: kur,
  }));

  return { tarih: veri.date, liste };
}
