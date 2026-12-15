# Dolar Çevirici · BSM447 Dönem Ödevi

| | |
|---|---|
| **Öğrenci no** | G231210022 |
| **Konu** | K29 · Döviz Çevirici (Frankfurter, ECB kurları) |
| **Varyant** | b · Dolar tabanlı (`https://api.frankfurter.dev/v1/latest?base=USD`) |
| **Ek kural** | 1 · Aşağı çekince yenileme |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`) |

React Native + Expo (JavaScript) ile yazılmış, üç ekranlı bir uygulama:

- **Liste (Dolar Kurları):** Kurlar uygulama açılınca `fetch` + `useEffect` ile çekilir. `rates` nesnesi `Object.entries` ile diziye çevrilip `FlatList`'e verilir. Üstteki miktar kutusuna yazılan USD tutarı her satırda anında çevrilir (iki ondalık basamak). Arama kutusu kod ya da ada göre, büyük/küçük harfe duyarsız süzer. Liste aşağı çekilince veri yeniden çekilir ve bu sırada gösterge döner (`RefreshControl`).
- **Detay:** Seçilen kur `route.params` ile gelir. 1, 10, 100 ve 1000 USD'nin karşılığını ve kurun tarihini gösterir. "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır.
- **Kaydedilenler:** Kaydedilen kurlar AsyncStorage'da saklanır, uygulama kapatılıp açılınca yerinde durur. Bir kayda dokununca aynı Detay ekranı açılır.

Düzen: Liste ve Kaydedilenler alt sekmelerdedir (Bottom Tab Navigator); Detay, Stack Navigator ile bunların üstünde açılır.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="docs/liste.jpg" width="250"> | <img src="docs/detay.jpg" width="250"> | <img src="docs/kaydedilenler.jpg" width="250"> |

## Bağlantılar

- **APK:** https://expo.dev/accounts/h_yusuf/projects/bsm447-odev-G231210022/builds/ed8391cd-8067-4710-a8c4-cbd2d7c1a098
- **Ekran kaydı (en fazla 1 dk):** https://drive.google.com/file/d/11xq5x-zKxhfeqsqnlmc0SnIR7LEZ9xe5/view?usp=sharing

## Çalıştırma

```bash
npm install
npx expo start
```

APK üretmek için:

```bash
npx eas-cli@latest build -p android --profile preview
```

## Proje yapısı

```
App.js                         Navigasyon (Stack + Bottom Tab)
src/api.js                     Frankfurter isteği, rates → dizi dönüşümü
src/storage.js                 AsyncStorage ile kaydet / çıkar / oku
src/screens/ListeEkrani.js     Liste, arama, miktar, aşağı çekince yenileme
src/screens/DetayEkrani.js     Detay ve Kaydet düğmesi
src/screens/KaydedilenlerEkrani.js  Kaydedilenler listesi
```
