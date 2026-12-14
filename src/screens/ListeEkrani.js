import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { kurlariGetir, TABAN } from '../api';

export default function ListeEkrani({ navigation }) {
  const [kurlar, setKurlar] = useState([]);
  const [tarih, setTarih] = useState('');
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yenileniyor, setYenileniyor] = useState(false); // Ek kural 1
  const [hata, setHata] = useState('');
  const [arama, setArama] = useState('');
  const [miktar, setMiktar] = useState('1');

  // Veriyi API'den çeken fonksiyon; hem ilk açılışta hem aşağı çekince çağrılır.
  async function veriyiCek() {
    try {
      setHata('');
      const sonuc = await kurlariGetir();
      setKurlar(sonuc.liste);
      setTarih(sonuc.tarih);
    } catch (e) {
      setHata('Veri alınamadı. İnternet bağlantınızı kontrol edin.');
    } finally {
      setYukleniyor(false);
      setYenileniyor(false);
    }
  }

  // Ekran ilk açıldığında bir kez veri çekilir.
  useEffect(() => {
    veriyiCek();
  }, []);

  // Ek kural 1: liste aşağı çekilince çağrılır, gösterge döner.
  function asagiCekince() {
    setYenileniyor(true);
    veriyiCek();
  }

  // Miktar kutusundaki yazıyı sayıya çevir (virgülü de kabul et).
  const sayi = parseFloat(miktar.replace(',', '.')) || 0;

  // Arama büyük/küçük harfe duyarsız: hem kod hem ad içinde aranır.
  const aranan = arama.trim().toLowerCase();
  const suzulmus = kurlar.filter(
    (k) =>
      k.code.toLowerCase().includes(aranan) ||
      k.name.toLowerCase().includes(aranan)
  );

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  return (
    <View style={styles.kapsayici}>
      <View style={styles.ust}>
        <Text style={styles.etiket}>Miktar ({TABAN})</Text>
        <TextInput
          style={styles.kutu}
          value={miktar}
          onChangeText={setMiktar}
          keyboardType="decimal-pad"
          placeholder="1"
        />
        <TextInput
          style={styles.kutu}
          value={arama}
          onChangeText={setArama}
          placeholder="Para birimi ara (ör. EUR, yen)"
          autoCapitalize="none"
        />
        {tarih ? <Text style={styles.tarih}>Kur tarihi: {tarih}</Text> : null}
        {hata ? <Text style={styles.hata}>{hata}</Text> : null}
      </View>

      <FlatList
        data={suzulmus}
        keyExtractor={(item) => item.code}
        refreshControl={
          <RefreshControl refreshing={yenileniyor} onRefresh={asagiCekince} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.satir}
            onPress={() =>
              navigation.navigate('Detay', {
                kayit: { code: item.code, name: item.name, rate: item.rate, date: tarih },
              })
            }
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.kod}>{item.code}</Text>
              <Text style={styles.ad}>{item.name}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.sonuc}>{(sayi * item.rate).toFixed(2)}</Text>
              <Text style={styles.ad}>1 {TABAN} = {item.rate}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.bos}>Sonuç bulunamadı</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, backgroundColor: '#f4f6fb' },
  orta: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8 },
  ust: { padding: 12, gap: 8, backgroundColor: '#fff' },
  etiket: { fontWeight: '600', color: '#1e3a8a' },
  kutu: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
  },
  tarih: { color: '#64748b', fontSize: 12 },
  hata: { color: '#dc2626' },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginTop: 8,
    padding: 14,
    borderRadius: 10,
  },
  kod: { fontSize: 18, fontWeight: 'bold', color: '#1e3a8a' },
  ad: { fontSize: 12, color: '#64748b' },
  sonuc: { fontSize: 18, fontWeight: '600' },
  bos: { textAlign: 'center', marginTop: 24, color: '#64748b' },
});
