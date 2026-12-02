import { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';

const COLUNAS = 3;
const MARGEM = 2;
const PADDING = 16;

export default function App() {
  const [fotos, setFotos] = useState([]);
  const { width } = useWindowDimensions();

  const tamanho = (width - PADDING * 2) / COLUNAS - MARGEM * 2;

  const escolherFoto = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });

    if (!resultado.canceled) {
      const uri = resultado.assets[0].uri;
      setFotos((atuais) => [uri, ...atuais]);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.titulo}>Mini-galeria</Text>

      <TouchableOpacity style={styles.botao} onPress={escolherFoto}>
        <Text style={styles.textoBotao}>Escolher foto</Text>
      </TouchableOpacity>

      <Text style={styles.contador}>Fotos: {fotos.length}</Text>

      <FlatList
        style={styles.lista}
        data={fotos}
        numColumns={COLUNAS}
        keyExtractor={(uri) => uri}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={{
              width: tamanho,
              height: tamanho,
              margin: MARGEM,
              borderRadius: 6,
            }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: PADDING,
  },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  botao: {
    backgroundColor: '#2F5BDB',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 16,
  },
  textoBotao: { color: '#FFFFFF', fontWeight: 'bold' },
  contador: { marginBottom: 12 },
  lista: { width: '100%' },
});