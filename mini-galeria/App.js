import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  TouchableOpacity,
  Alert,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import { File, Directory, Paths } from 'expo-file-system';

const COLUNAS = 3;
const MARGEM = 2;
const PADDING = 16;

// fora do componente: a pasta onde as fotos ficam
const pasta = new Directory(Paths.document, 'fotos');

async function guardarNaPasta(uri) {
  pasta.create({ idempotent: true });

  const origem = new File(uri);
  const extensao = uri.split('.').pop();
  const nome = `${Date.now()}.${extensao}`;
  const destino = new File(pasta, nome);

  await origem.copy(destino);
  return destino.uri;
}

export default function App() {
  const [fotos, setFotos] = useState([]);
  const { width } = useWindowDimensions();

  const tamanho = (width - PADDING * 2) / COLUNAS - MARGEM * 2;

  useEffect(() => {
    pasta.create({ idempotent: true });

    const guardadas = pasta
      .list()
      .filter((item) => item instanceof File)
      .sort((a, b) => b.name.localeCompare(a.name))
      .map((f) => ({ id: f.uri, uri: f.uri }));

    setFotos(guardadas);
  }, []);

  const adicionarFoto = async (resultado) => {
    if (resultado.canceled) return;

    const uriGuardado = await guardarNaPasta(resultado.assets[0].uri);
    const nova = { id: uriGuardado, uri: uriGuardado };
    setFotos((atuais) => [nova, ...atuais]);
  };

  const escolherFoto = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    await adicionarFoto(resultado);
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
    await adicionarFoto(resultado);
  };

  const apagarFoto = (foto) => {
    Alert.alert('Apagar foto?', 'Não dá para desfazer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: () => {
          new File(foto.uri).delete();
          setFotos((atuais) => atuais.filter((f) => f.id !== foto.id));
        },
      },
    ]);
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
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable onLongPress={() => apagarFoto(item)}>
            <Image
              source={{ uri: item.uri }}
              style={{
                width: tamanho,
                height: tamanho,
                margin: MARGEM,
                borderRadius: 6,
              }}
            />
          </Pressable>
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