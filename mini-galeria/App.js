import { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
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

  const adicionarFoto = (resultado) => {
    if (!resultado.canceled) {
      const uri = resultado.assets[0].uri;
      setFotos((atuais) => [uri, ...atuais]);
    }
  };

  const escolherFoto = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    adicionarFoto(resultado);
  };

  const tirarFoto = async () => {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissao.granted) {
      Alert.alert('Permissão negada', 'É preciso permitir o acesso à câmara.');
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    });
    adicionarFoto(resultado);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.titulo}>Mini-galeria</Text>

      <View style={styles.botoes}>
        <TouchableOpacity style={styles.botao} onPress={tirarFoto}>
          <Text style={styles.textoBotao}>Tirar foto</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botao} onPress={escolherFoto}>
          <Text style={styles.textoBotao}>Escolher da galeria</Text>
        </TouchableOpacity>
      </View>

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
  botoes: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  botao: {
    backgroundColor: '#2F5BDB',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  textoBotao: { color: '#FFFFFF', fontWeight: 'bold' },
  contador: { marginBottom: 12 },
  lista: { width: '100%' },
});