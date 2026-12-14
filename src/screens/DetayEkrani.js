import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { kayitliMi, kaydet, kayittanCikar } from '../storage';
import { TABAN } from '../api';

const MIKTARLAR = [1, 10, 100, 1000];

export default function DetayEkrani({ route, navigation }) {
  // Kayıt, navigasyon parametresiyle gelir (global değişken yok).
  const { kayit } = route.params;
  const [kayitli, setKayitli] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: kayit.code });
    kayitliMi(kayit.code).then(setKayitli);
  }, [kayit.code]);

  async function dugmeyeBasinca() {
    if (kayitli) {
      await kayittanCikar(kayit.code);
      setKayitli(false);
    } else {
      await kaydet(kayit);
      setKayitli(true);
    }
  }

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>{kayit.code}</Text>
      <Text style={styles.ad}>{kayit.name}</Text>
      <Text style={styles.tarih}>Kurun tarihi: {kayit.date}</Text>

      <View style={styles.kart}>
        {MIKTARLAR.map((m) => (
          <View key={m} style={styles.satir}>
            <Text style={styles.sol}>
              {m} {TABAN}
            </Text>
            <Text style={styles.sag}>
              {(m * kayit.rate).toFixed(2)} {kayit.code}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.dugme, kayitli && styles.dugmeKirmizi]}
        onPress={dugmeyeBasinca}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, padding: 20, backgroundColor: '#f4f6fb' },
  baslik: { fontSize: 36, fontWeight: 'bold', color: '#1e3a8a' },
  ad: { fontSize: 16, color: '#334155' },
  tarih: { marginTop: 4, color: '#64748b' },
  kart: { marginTop: 20, backgroundColor: '#fff', borderRadius: 10, padding: 8 },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  sol: { fontSize: 16, color: '#475569' },
  sag: { fontSize: 16, fontWeight: '600' },
  dugme: {
    marginTop: 24,
    backgroundColor: '#1e3a8a',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  dugmeKirmizi: { backgroundColor: '#dc2626' },
  dugmeYazi: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
