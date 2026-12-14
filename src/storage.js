// Kaydedilen kurlar AsyncStorage'da tek bir anahtar altında JSON dizi olarak tutulur.
// Uygulama kapatılıp açılsa da veri telefonda kalır.
import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';

// Kayıtlı listeyi okur; hiç kayıt yoksa boş dizi döner.
export async function kayitlariGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

// Verilen kodda bir kayıt var mı?
export async function kayitliMi(kod) {
  const liste = await kayitlariGetir();
  return liste.some((k) => k.code === kod);
}

// Yeni kaydı listeye ekler.
export async function kaydet(kayit) {
  const liste = await kayitlariGetir();
  liste.push(kayit);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

// Koda göre kaydı listeden çıkarır.
export async function kayittanCikar(kod) {
  const liste = await kayitlariGetir();
  const yeni = liste.filter((k) => k.code !== kod);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeni));
}
