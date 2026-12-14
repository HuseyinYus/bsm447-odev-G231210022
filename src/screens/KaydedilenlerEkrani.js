import { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kayitlariGetir } from '../storage';
import { TABAN } from '../api';

export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekmeye her dönüldüğünde AsyncStorage'dan güncel liste okunur.
  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setKayitlar);
    }, [])
  );

  return (
    <FlatList
      style={styles.kapsayici}
      data={kayitlar}
      keyExtractor={(item) => item.code}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { kayit: item })}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.kod}>{item.code}</Text>
            <Text style={styles.ad}>{item.name}</Text>
          </View>
          <Text style={styles.kur}>
            1 {TABAN} = {item.rate}
          </Text>
        </TouchableOpacity>
      )}
      ListEmptyComponent={<Text style={styles.bos}>Kaydedilen kur yok</Text>}
    />
  );
}

const styles = StyleSheet.create({
  kapsayici: { flex: 1, backgroundColor: '#f4f6fb' },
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
  kur: { fontSize: 14, fontWeight: '600' },
  bos: { textAlign: 'center', marginTop: 40, color: '#64748b' },
});
